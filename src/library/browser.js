import { requireTree, setGraphCollapsed } from './graph.ts';
const nativeOf = event => event.originalEvent ?? event;
const isElementNode = value => value?.nodeType === 1;
const isHtmlElement = value => isElementNode(value) && value.namespaceURI === 'http://www.w3.org/1999/xhtml';
const isStyledElement = element => 'style' in element;
const findAll = (parent, selector) => Array.from(parent.querySelectorAll(selector));
const childrenOf = element => Array.from(element.children);
const isFamilySource = rows => Array.isArray(rows[0]);

const elementDataStore = new WeakMap();

const nodeLayoutStore = new WeakMap();

let exportSequence = 0;

const getWindow = () => (typeof globalThis !== 'undefined' && globalThis.window ? globalThis.window : window);

const getDocument = () => {
    const currentWindow = getWindow();
    return currentWindow && currentWindow.document
      ? currentWindow.document
      : (typeof globalThis !== 'undefined' && globalThis.document ? globalThis.document : document);
  };

const isNode = (value) => value && typeof value.nodeType === 'number';

const isNodeList = (value) => value && typeof value.length === 'number' && typeof value !== 'string' && !isNode(value);

const isHtmlString = (value) => typeof value === 'string' && value.trim().startsWith('<') && value.trim().endsWith('>');

const isPlainObject = (value) => Object.prototype.toString.call(value) === '[object Object]';

const unique = (elements) => Array.from(new Set(elements.filter(Boolean)));

function getElement(input, context) {
    return normalizeInput(input, context || getDocument())[0] || null;
  }

function getElements(input, context) {
    return normalizeInput(input, context || getDocument());
  }

function getChildNodesContainer(nodeElement) {
    const nodeData = getState(nodeElement, 'sourceData');
    const containers = Array.from(nodeElement.parentElement ? nodeElement.parentElement.children : []).filter(function (element) {
      return element.classList.contains('nodes');
    });
    const ownedContainer = containers.find(function (container) {
      return nodeData && getState(container, 'parentData') === nodeData;
    });
    if (ownedContainer) {
      return ownedContainer;
    }
    if (containers.some(function (container) { return !!getState(container, 'parentData'); })) {
      return null;
    }
    const nextElement = nodeElement.nextElementSibling;
    if (nextElement && nextElement.classList.contains('nodes')) {
      return nextElement;
    }
    if (nodeElement.parentElement && nodeElement.parentElement.classList.contains('hierarchy')) {
      return Array.from(nodeElement.parentElement.children).find(function (element) {
        return element.classList.contains('nodes');
      }) || null;
    }
    return null;
  }

function getChildControlNode(nodeElement) {
    const familyElement = nodeElement.parentElement;
    if (getChildNodesContainer(nodeElement) || !familyElement || !familyElement.classList.contains('couple')) {
      return nodeElement;
    }
    const containers = Array.from(familyElement.children).filter(function (element) {
      return element.classList.contains('nodes');
    });
    if (containers.length !== 1) {
      return nodeElement;
    }
    const parentData = getState(containers[0], 'parentData');
    return Array.from(familyElement.children).find(function (element) {
      return element.classList.contains('node') && getState(element, 'sourceData') === parentData;
    }) || nodeElement;
  }

function mergeObjects() {
    return Object.assign.apply(Object, [{}].concat(Array.from(arguments)));
  }

function mergeChartOptions(defaults) {
    const options = mergeObjects({}, defaults);
    options.icons = mergeObjects({}, defaults.icons);
    Array.from(arguments).slice(1).forEach(function (overrides) {
      if (!overrides) {
        return;
      }
      Object.assign(options, overrides, { icons: mergeObjects({}, options.icons, overrides.icons) });
      if (Object.prototype.hasOwnProperty.call(overrides, 'drag')
        && !Object.prototype.hasOwnProperty.call(overrides, 'draggable')) {
        options.draggable = overrides.drag;
      }
      if (Object.prototype.hasOwnProperty.call(overrides, 'visibleLevel')
        && overrides.visibleLevel === true) {
        options.visibleLevel = defaults.visibleLevel;
      }
    });
    options.visibleLevel = options.visibleLevel === true ? defaults.visibleLevel
      : options.visibleLevel === false ? 1 : Number(options.visibleLevel);
    if (!Number.isInteger(options.visibleLevel) || options.visibleLevel < 0) {
      throw new RangeError('visibleLevel must be a nonnegative integer or boolean');
    }
    options.zoomoutLimit = Number(options.zoomoutLimit);
    options.zoominLimit = Number(options.zoominLimit);
    if (!Number.isFinite(options.zoomoutLimit) || !Number.isFinite(options.zoominLimit)
      || options.zoomoutLimit <= 0 || options.zoominLimit < options.zoomoutLimit) {
      throw new RangeError('zoom limits must be positive and zoomoutLimit must not exceed zoominLimit');
    }
    if (!['t2b', 'b2t', 'l2r', 'r2l'].includes(options.direction)) {
      throw new RangeError('direction must be t2b, b2t, l2r, or r2l');
    }
    return options;
  }

function cloneDatasource(data) {
    if (Array.isArray(data)) {
      return data.map(cloneDatasource);
    }
    if (!isPlainObject(data)) {
      return data;
    }
    const copy = Object.assign({}, data);
    if (Array.isArray(data.children)) {
      copy.children = data.children.map(cloneDatasource);
    }
    return copy;
  }

function prepareNodeData(data, resetLayout) {
    if (Array.isArray(data)) {
      data.forEach(function (item) {
        prepareNodeData(item, resetLayout);
      });
      return;
    }
    if (!isPlainObject(data)) {
      return;
    }
    const layoutKeys = ['compact', 'associatedCompact', 'vertical', 'level', 'parentId'];
    let layout = nodeLayoutStore.get(data);
    if (!layout) {
      layout = {};
      layoutKeys.forEach(function (key) {
        if (Object.prototype.hasOwnProperty.call(data, key)) {
          layout[key] = data[key];
        }
      });
      nodeLayoutStore.set(data, layout);
    }
    if (resetLayout) {
      delete layout.level;
      delete layout.parentId;
    }
    layoutKeys.forEach(function (key) {
      if (Object.prototype.hasOwnProperty.call(layout, key)) {
        data[key] = layout[key];
      } else {
        delete data[key];
      }
    });
    (data.children || []).forEach(function (child) {
      prepareNodeData(child, resetLayout);
    });
  }

function usesCompactLayout(data, options, level) {
    return !!data.compact && !data.hybrid && !data.vertical
      && !(options.verticalLevel && level + 1 >= options.verticalLevel);
  }

function findDataLocation(datasource, target) {
    let location = null;
    const visit = function (data, parent, list, index, outerList, outerIndex) {
      if (location) {
        return;
      }
      if (Array.isArray(data)) {
        data.forEach(function (item, itemIndex) {
          visit(item, parent, data, itemIndex, list, index);
        });
      } else if (data === target) {
        location = { parent: parent, list: list, index: index, outerList: outerList, outerIndex: outerIndex };
      } else if (data && data.children) {
        visit(data.children, data, null, null, null, null);
      }
    };
    visit(datasource, null, null, null, null, null);
    return location;
  }

function forEachValue(collection, callback) {
    if (Array.isArray(collection) || isNodeList(collection)) {
      for (let index = 0; index < collection.length; index += 1) {
        if (callback.call(collection[index], index, collection[index]) === false) {
          break;
        }
      }
      return collection;
    }
    Object.keys(collection || {}).some((key) => callback.call(collection[key], key, collection[key]) === false);
    return collection;
  }

function normalizeSelector(selector) {
    if (!selector) {
      return selector;
    }
    return selector.replace(/:not\("([^"]+)"\)/g, ':not($1)');
  }

function parseSelector(selector) {
    const normalizedSelector = normalizeSelector(selector || '*');
    const meta = {
      selector: normalizedSelector,
      first: false,
      last: false,
      gt: null,
      hidden: false,
      visible: false
    };
    meta.selector = meta.selector.replace(/:first(?![\w-])/g, function () {
      meta.first = true;
      return '';
    });
    meta.selector = meta.selector.replace(/:last(?![\w-])/g, function () {
      meta.last = true;
      return '';
    });
    meta.selector = meta.selector.replace(/:gt\((\d+)\)/g, function (_, index) {
      meta.gt = Number(index);
      return '';
    });
    meta.selector = meta.selector.replace(/:hidden\b/g, function () {
      meta.hidden = true;
      return '';
    });
    meta.selector = meta.selector.replace(/:visible\b/g, function () {
      meta.visible = true;
      return '';
    });
    meta.selector = meta.selector.trim() || '*';
    return meta;
  }

function isVisibleElement(element, cache) {
    if (!element || element.nodeType !== 1) {
      return false;
    }
    const visited = [];
    let visible = true;
    let currentElement = element;
    while (currentElement && currentElement.nodeType === 1) {
      if (cache && cache.has(currentElement)) {
        visible = cache.get(currentElement);
        break;
      }
      visited.push(currentElement);
      const style = getWindow().getComputedStyle(currentElement);
      if (currentElement.classList.contains('hidden') || style.display === 'none'
        || style.visibility === 'hidden' || style.visibility === 'collapse' || style.opacity === '0') {
        visible = false;
        break;
      }
      currentElement = currentElement.parentElement;
    }
    if (cache) {
      visited.forEach(function (ancestor) { cache.set(ancestor, visible); });
    }
    return visible;
  }

function matchesSelector(element, selector) {
    if (!selector || selector === '*') {
      return true;
    }
    if (!element || element.nodeType !== 1) {
      return false;
    }
    try {
      return element.matches(selector);
    } catch (error) {
      return false;
    }
  }

function filterBySelector(elements, selector) {
    const meta = parseSelector(selector);
    let filtered = elements.filter((element) => matchesSelector(element, meta.selector));
    if (meta.hidden) {
      const cache = new WeakMap();
      filtered = filtered.filter((element) => !isVisibleElement(element, cache));
    }
    if (meta.visible) {
      const cache = new WeakMap();
      filtered = filtered.filter((element) => isVisibleElement(element, cache));
    }
    if (meta.gt !== null) {
      filtered = filtered.filter((_, index) => index > meta.gt);
    }
    if (meta.first) {
      filtered = filtered.slice(0, 1);
    }
    if (meta.last) {
      filtered = filtered.slice(-1);
    }
    return filtered;
  }

function createNodesFromHtml(html) {
    const template = getDocument().createElement('template');
    template.innerHTML = html.trim();
    return Array.from(template.content.childNodes);
  }

function toDataKey(key) {
    return String(key).replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
  }

function getStoredState(element) {
    if (!elementDataStore.has(element)) {
      elementDataStore.set(element, {});
    }
    return elementDataStore.get(element);
  }

function setState(element, key, value) {
    const store = getStoredState(element);
    store[toDataKey(key)] = value;
  }

function getState(element, key) {
    const store = getStoredState(element);
    const normalizedKey = toDataKey(key);
    if (Object.prototype.hasOwnProperty.call(store, normalizedKey)) {
      return store[normalizedKey];
    }
    return undefined;
  }

function getDatasetSnapshot(element) {
    return element.dataset ? Object.assign({}, element.dataset) : {};
  }

function normalizeInput(input, context) {
    if (input === null || input === undefined) {
      return [];
    }
    if (Array.isArray(input)) {
      return unique(input.flatMap((item) => normalizeInput(item, context)));
    }
    if (isNode(input)) {
      return [input];
    }
    if (isNodeList(input)) {
      return Array.from(input).flatMap((item) => normalizeInput(item, context));
    }
    if (typeof input === 'string') {
      if (isHtmlString(input)) {
        return createNodesFromHtml(input);
      }
      const currentDocument = getDocument();
      const parents = normalizeInput(context || currentDocument, currentDocument);
      const select = function (parent) {
        try {
          return Array.from(parent.querySelectorAll(input));
        } catch (error) {
          const meta = parseSelector(input);
          if (meta.selector === input) {
            throw error;
          }
          return filterBySelector(Array.from(parent.querySelectorAll(meta.selector)), input);
        }
      };
      const selected = parents.length
        ? parents.flatMap((parent) => {
            if (parent.nodeType !== 1 && parent.nodeType !== 9) {
              return [];
            }
            return select(parent);
          })
        : select(currentDocument);
      return unique(selected);
    }
    return [];
  }

function createTriggeredEvent(eventLike, extraData) {
    const type = typeof eventLike === 'string' ? eventLike : eventLike.type;
    const event = new (getWindow().CustomEvent)(type, {
      bubbles: true,
      cancelable: true,
      detail: extraData
    });
    event.originalEvent = event;
    event.data = extraData;
    event.delegateTarget = null;
    return event;
  }

function clampValue(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

function isTransparentColor(colorValue) {
    const normalizedColor = (colorValue || '').replace(/\s+/g, '').toLowerCase();

    return !normalizedColor
      || normalizedColor === 'transparent'
      || normalizedColor === 'rgba(0,0,0,0)'
      || normalizedColor === 'hsla(0,0%,0%,0)';
  }

function toReadableMinimapColor(colorValue) {
    const rgbaMatch = /^rgba?\(([^)]+)\)$/i.exec((colorValue || '').trim());
    const darkenFactor = 0.68;
    let channelValues;

    if (!rgbaMatch) {
      return colorValue;
    }

    channelValues = rgbaMatch[1].split(',').slice(0, 3).map(function (value) {
      return clampValue(Math.round(parseFloat(value.trim()) * darkenFactor), 0, 255);
    });

    if (channelValues.some(function (value) { return Number.isNaN(value); })) {
      return colorValue;
    }

    return 'rgb(' + channelValues.join(', ') + ')';
  }

function getMinimapNodeColor(nodeElement) {
    const fallbackColor = 'rgba(217, 83, 79, 0.8)';
    const titleElement = nodeElement ? nodeElement.querySelector('.title') : null;
    const primaryColor = titleElement ? getWindow().getComputedStyle(titleElement).backgroundColor : '';
    if (!isTransparentColor(primaryColor)) {
        return toReadableMinimapColor(primaryColor);
    }
    const secondaryColorCandidates = [
        nodeElement,
        titleElement,
        nodeElement ? nodeElement.querySelector('.content') : null
    ].flatMap(function (element) {
        const style = element ? getWindow().getComputedStyle(element) : null;
        if (!style) {
            return [];
        }
        return [
            style.backgroundColor,
            style.borderTopColor,
            style.borderRightColor,
            style.borderBottomColor,
            style.borderLeftColor
        ];
    });
    return toReadableMinimapColor((!isTransparentColor(primaryColor) && primaryColor) || secondaryColorCandidates.find(function (color) {
        return !isTransparentColor(color);
    }) || fallbackColor);
}
const MINIMAP_NODE_HEIGHT = 18;
function renderMinimapNodes(chartElement, minimapContentElement, chartRect, chartScale) {
    const fragment = getDocument().createDocumentFragment();
    const visibilityCache = new WeakMap();

    Array.from(chartElement.querySelectorAll('.node')).filter(function (nodeElement) {
      return isVisibleElement(nodeElement, visibilityCache);
    }).forEach(function (nodeElement) {
      const nodeRect = nodeElement.getBoundingClientRect();
      const minimapNodeElement = getDocument().createElement('div');
      const nodeTop = (nodeRect.top - chartRect.top) / chartScale;

      minimapNodeElement.className = 'orgchart-minimap-node';
      minimapNodeElement.style.left = Math.max((nodeRect.left - chartRect.left) / chartScale, 0) + 'px';
      minimapNodeElement.style.top = Math.max(nodeTop + ((nodeRect.height / chartScale - MINIMAP_NODE_HEIGHT) / 2), 0) + 'px';
      minimapNodeElement.style.width = Math.max(nodeRect.width / chartScale, 6) + 'px';
      minimapNodeElement.style.height = MINIMAP_NODE_HEIGHT + 'px';
      minimapNodeElement.style.backgroundColor = getMinimapNodeColor(nodeElement);
      fragment.appendChild(minimapNodeElement);
    });

    minimapContentElement.innerHTML = '';
    minimapContentElement.appendChild(fragment);
  }

function getChartTransform(chartElement) {
    let currentTransform;
    let matrixValues = [1, 0, 0, 1, 0, 0];
    let currentScale = 1;
    let currentTranslateX = 0;
    let currentTranslateY = 0;

    if (!chartElement) {
      return {
        scale: currentScale,
        translateX: currentTranslateX,
        translateY: currentTranslateY,
        matrix: matrixValues
      };
    }

    currentTransform = getWindow().getComputedStyle(chartElement).transform || chartElement.style.transform || 'none';
    if (currentTransform && currentTransform !== 'none') {
      if (currentTransform.indexOf('matrix3d(') === 0) {
        matrixValues = currentTransform.slice(9, -1).split(',').map(function (value) {
          return getWindow().parseFloat(value.trim());
        });
        currentScale = Math.hypot(matrixValues[0], matrixValues[1], matrixValues[2]) || 1;
        currentTranslateX = matrixValues[12] || 0;
        currentTranslateY = matrixValues[13] || 0;
      } else if (currentTransform.indexOf('matrix(') === 0) {
        matrixValues = currentTransform.slice(7, -1).split(',').map(function (value) {
          return getWindow().parseFloat(value.trim());
        });
        currentScale = Math.hypot(matrixValues[0], matrixValues[1]) || 1;
        currentTranslateX = matrixValues[4] || 0;
        currentTranslateY = matrixValues[5] || 0;
      } else if (currentTransform.indexOf('scale3d(') === 0) {
        matrixValues = currentTransform.slice(8, -1).split(',').map(function (value) {
          return getWindow().parseFloat(value.trim());
        });
        currentScale = Math.abs(matrixValues[0]) || 1;
        matrixValues = [matrixValues[0], 0, 0, 0, 0, matrixValues[1], 0, 0, 0, 0, matrixValues[2], 0, 0, 0, 0, 1];
      } else if (currentTransform.indexOf('scale(') === 0) {
        matrixValues = currentTransform.slice(6, -1).split(',').map(function (value) {
          return getWindow().parseFloat(value.trim());
        });
        currentScale = Math.abs(matrixValues[0]) || 1;
        matrixValues = [matrixValues[0], 0, 0, matrixValues[1] === undefined ? matrixValues[0] : matrixValues[1], 0, 0];
      }
    }

    return {
      scale: currentScale,
      translateX: currentTranslateX,
      translateY: currentTranslateY,
      matrix: matrixValues
    };
  }

function applyChartTransform(chartElement, chartTransform, scale, translateX, translateY) {
    const matrixValues = chartTransform.matrix.slice();
    const scaleRatio = scale / chartTransform.scale;
    const is3d = matrixValues.length === 16;
    const linearIndexes = is3d ? [0, 1, 2, 4, 5, 6, 8, 9, 10] : [0, 1, 2, 3];

    linearIndexes.forEach(function (index) {
      matrixValues[index] *= scaleRatio;
    });
    matrixValues[is3d ? 12 : 4] = translateX;
    matrixValues[is3d ? 13 : 5] = translateY;
    chartElement.style.transformOrigin = '0 0';
    chartElement.style.transform = (is3d ? 'matrix3d(' : 'matrix(') + matrixValues.join(', ') + ')';
  }

function waitForTransition(element, callback) {
    const chart = element.closest('.orgchart');
    let pending = chart ? getState(chart, 'pendingTransitions') : null;
    if (chart && !pending) {
      pending = new Set();
      setState(chart, 'pendingTransitions', pending);
    }
    const style = getWindow().getComputedStyle(element);
    const durations = (style.transitionDuration || '0.3s').split(',');
    const delays = (style.transitionDelay || '0s').split(',');
    const milliseconds = function (value) {
      return parseFloat(value) * (value.trim().endsWith('ms') ? 1 : 1000) || 0;
    };
    const duration = Math.max.apply(Math, durations.map(function (value, index) {
      return milliseconds(value) + milliseconds(delays[index % delays.length]);
    }));
    let timer;
    let finished = false;
    const cancel = function () {
      finished = true;
      getWindow().clearTimeout(timer);
      element.removeEventListener('transitionend', finish);
      element.removeEventListener('transitioncancel', finish);
      if (pending) {
        pending.delete(cancel);
      }
    };
    cancel.element = element;
    const finish = function (event) {
      if (finished || (event && (event.target !== element
        || (event.propertyName && !['transform', 'opacity'].includes(event.propertyName))))) {
        return;
      }
      cancel();
      callback(event || { target: element });
    };
    if (pending) {
      pending.add(cancel);
    }
    element.addEventListener('transitionend', finish);
    element.addEventListener('transitioncancel', finish);
    if (duration > 0) {
      timer = getWindow().setTimeout(function () { finish(); }, duration + 50);
    } else {
      Promise.resolve().then(function () { finish(); });
    }
  }

const minimapMethods = {
attachMinimap: function () {
      const orgChart = this;
      const chartContainerElement = this.chartContainer;
      const chartElement = this.chart;
      let minimapElement;
      let minimapStageElement;
      let minimapContentElement;
      let minimapViewportElement;
      let minimapWheelBoundHandler;
      let minimapPointerDownBoundHandler;
      let minimapViewportChangeBoundHandler;
      let minimapMutationObserver;
      let minimapResizeObserver;

      if (!chartContainerElement || !chartElement) {
        return;
      }

      this.detachMinimap();
      if (!getWindow().getComputedStyle(chartContainerElement).position || getWindow().getComputedStyle(chartContainerElement).position === 'static') {
        setState(chartContainerElement, 'minimapOriginalPosition', chartContainerElement.style.position || '');
        setState(chartContainerElement, 'minimapManagedPosition', true);
        chartContainerElement.style.position = 'relative';
      }

      minimapElement = getDocument().createElement('div');
      minimapElement.className = 'orgchart-minimap';
      minimapStageElement = getDocument().createElement('div');
      minimapStageElement.className = 'orgchart-minimap-stage';
      minimapContentElement = getDocument().createElement('div');
      minimapContentElement.className = 'orgchart-minimap-content';
      minimapViewportElement = getDocument().createElement('div');
      minimapViewportElement.className = 'orgchart-minimap-viewport';

      minimapStageElement.appendChild(minimapContentElement);
      minimapStageElement.appendChild(minimapViewportElement);
      minimapElement.appendChild(minimapStageElement);
      chartContainerElement.appendChild(minimapElement);

      minimapWheelBoundHandler = function (event) {
        orgChart.minimapWheelHandler(event);
      };
      minimapPointerDownBoundHandler = function (event) {
        orgChart.minimapStartHandler(event);
      };
      minimapViewportChangeBoundHandler = function () {
        orgChart.scheduleMinimapUpdate();
      };

      minimapElement.addEventListener('wheel', minimapWheelBoundHandler, { passive: false });
      minimapViewportElement.addEventListener('mousedown', minimapPointerDownBoundHandler);
      chartContainerElement.addEventListener('scroll', minimapViewportChangeBoundHandler);
      getWindow().addEventListener('resize', minimapViewportChangeBoundHandler);

      if (typeof getWindow().MutationObserver !== 'undefined') {
        minimapMutationObserver = new (getWindow().MutationObserver)(function (mutations) {
          const controlsSelector = '.edge, .toggleBtn, .backToCompactSymbol, .backToLooseSymbol';
          const needsRefresh = mutations.some(function (mutation) {
            if (mutation.type === 'childList') {
              return Array.from(mutation.addedNodes).concat(Array.from(mutation.removedNodes)).some(function (node) {
                return node.nodeType !== 1 || !node.matches(controlsSelector);
              });
            }
            if (mutation.target.matches(controlsSelector)) {
              return false;
            }
            const layoutClasses = function (value) {
              return (value || '').split(/\s+/).filter(function (className) {
                return className && !['controls-active', 'focused', 'allowedDrop', 'currentDropTarget'].includes(className);
              }).sort().join(' ');
            };
            return layoutClasses(mutation.oldValue) !== layoutClasses(mutation.target.getAttribute('class'));
          });
          if (needsRefresh) {
            orgChart.scheduleMinimapUpdate(true);
          }
        });
        minimapMutationObserver.observe(chartElement, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeOldValue: true,
          attributeFilter: ['class']
        });
      }
      if (typeof getWindow().ResizeObserver !== 'undefined') {
        minimapResizeObserver = new (getWindow().ResizeObserver)(function () {
          orgChart.scheduleMinimapUpdate(true);
        });
        minimapResizeObserver.observe(chartContainerElement);
        minimapResizeObserver.observe(chartElement);
      }

      setState(chartElement, 'minimapElement', minimapElement);
      setState(chartElement, 'minimapStageElement', minimapStageElement);
      setState(chartElement, 'minimapContentElement', minimapContentElement);
      setState(chartElement, 'minimapViewportElement', minimapViewportElement);
      setState(chartElement, 'minimapWheelBoundHandler', minimapWheelBoundHandler);
      setState(chartElement, 'minimapPointerDownBoundHandler', minimapPointerDownBoundHandler);
      setState(chartElement, 'minimapViewportChangeBoundHandler', minimapViewportChangeBoundHandler);
      setState(chartElement, 'minimapMutationObserver', minimapMutationObserver || null);
      setState(chartElement, 'minimapResizeObserver', minimapResizeObserver || null);

      this.updateMinimap(true);
    },
detachMinimap: function () {
      const chartContainerElement = this.chartContainer;
      const chartElement = this.chart;
      let minimapElement;
      let minimapViewportElement;
      let minimapWheelBoundHandler;
      let minimapPointerDownBoundHandler;
      let minimapMoveBoundHandler;
      let minimapEndBoundHandler;
      let minimapMutationObserver;
      let minimapViewportChangeBoundHandler;
      let minimapResizeObserver;

      if (chartElement) {
        const frame = getState(chartElement, 'minimapFrame');
        if (frame !== null && frame !== undefined) {
          if (getWindow().cancelAnimationFrame) {
            getWindow().cancelAnimationFrame(frame);
          } else {
            getWindow().clearTimeout(frame);
          }
          setState(chartElement, 'minimapFrame', null);
        }
        minimapElement = getState(chartElement, 'minimapElement');
        minimapViewportElement = getState(chartElement, 'minimapViewportElement');
        minimapWheelBoundHandler = getState(chartElement, 'minimapWheelBoundHandler');
        minimapPointerDownBoundHandler = getState(chartElement, 'minimapPointerDownBoundHandler');
        minimapMoveBoundHandler = getState(chartElement, 'minimapMoveBoundHandler');
        minimapEndBoundHandler = getState(chartElement, 'minimapEndBoundHandler');
        minimapMutationObserver = getState(chartElement, 'minimapMutationObserver');
        minimapViewportChangeBoundHandler = getState(chartElement, 'minimapViewportChangeBoundHandler');
        minimapResizeObserver = getState(chartElement, 'minimapResizeObserver');

        if (minimapElement && minimapWheelBoundHandler) {
          minimapElement.removeEventListener('wheel', minimapWheelBoundHandler);
        }
        if (minimapViewportElement && minimapPointerDownBoundHandler) {
          minimapViewportElement.removeEventListener('mousedown', minimapPointerDownBoundHandler);
        }
        if (minimapMoveBoundHandler) {
          getDocument().removeEventListener('mousemove', minimapMoveBoundHandler);
        }
        if (minimapEndBoundHandler) {
          getDocument().removeEventListener('mouseup', minimapEndBoundHandler);
        }
        if (minimapMutationObserver) {
          minimapMutationObserver.disconnect();
        }
        if (minimapViewportChangeBoundHandler) {
          chartContainerElement.removeEventListener('scroll', minimapViewportChangeBoundHandler);
          getWindow().removeEventListener('resize', minimapViewportChangeBoundHandler);
        }
        if (minimapResizeObserver) {
          minimapResizeObserver.disconnect();
        }
        if (minimapElement && minimapElement.parentElement) {
          minimapElement.remove();
        }

        [
          'minimapElement',
          'minimapStageElement',
          'minimapContentElement',
          'minimapViewportElement',
          'minimapWheelBoundHandler',
          'minimapPointerDownBoundHandler',
          'minimapMoveBoundHandler',
          'minimapEndBoundHandler',
          'minimapMutationObserver',
          'minimapViewportChangeBoundHandler',
          'minimapResizeObserver',
          'minimapDragState',
          'minimapScale',
          'minimapOffsetX',
          'minimapOffsetY',
          'minimapContentWidth',
          'minimapContentHeight'
        ].forEach(function (key) {
          setState(chartElement, key, null);
        });
      }

      if (chartContainerElement && getState(chartContainerElement, 'minimapManagedPosition')) {
        chartContainerElement.style.position = getState(chartContainerElement, 'minimapOriginalPosition') || '';
        setState(chartContainerElement, 'minimapManagedPosition', null);
        setState(chartContainerElement, 'minimapOriginalPosition', null);
      }
    },
minimapWheelHandler: function (event) {
      const chartContainerElement = this.chartContainer;

      if (!this.chart || !chartContainerElement) {
        return;
      }
      if (typeof event.preventDefault === 'function') {
        event.preventDefault();
      }
      if (typeof event.stopPropagation === 'function') {
        event.stopPropagation();
      }

      this.setChartScale(this.chart, 1 + (event.deltaY > 0 ? -0.2 : 0.2), {
        x: chartContainerElement.getBoundingClientRect().left + (chartContainerElement.clientWidth / 2),
        y: chartContainerElement.getBoundingClientRect().top + (chartContainerElement.clientHeight / 2)
      });
    },
minimapStartHandler: function (event) {
      const chartElement = this.chart;
      const minimapViewportElement = chartElement ? getState(chartElement, 'minimapViewportElement') : null;
      const minimapMoveBoundHandler = this.minimapMoveHandler.bind(this);
      const minimapEndBoundHandler = this.minimapEndHandler.bind(this);
      const viewportRect = minimapViewportElement ? minimapViewportElement.getBoundingClientRect() : null;

      if (!chartElement || !minimapViewportElement || !viewportRect) {
        return;
      }
      if (typeof event.preventDefault === 'function') {
        event.preventDefault();
      }

      setState(chartElement, 'minimapDragState', {
        startClientX: event.clientX,
        startClientY: event.clientY,
        startLeft: viewportRect.left,
        startTop: viewportRect.top,
        viewportWidth: viewportRect.width,
        viewportHeight: viewportRect.height
      });
      setState(chartElement, 'minimapMoveBoundHandler', minimapMoveBoundHandler);
      setState(chartElement, 'minimapEndBoundHandler', minimapEndBoundHandler);
      getDocument().addEventListener('mousemove', minimapMoveBoundHandler);
      getDocument().addEventListener('mouseup', minimapEndBoundHandler);
    },
minimapMoveHandler: function (event) {
      const chartElement = this.chart;
      const dragState = chartElement ? getState(chartElement, 'minimapDragState') : null;
      const minimapStageElement = chartElement ? getState(chartElement, 'minimapStageElement') : null;
      let stageRect;

      if (!chartElement || !dragState || !minimapStageElement) {
        return;
      }

      stageRect = minimapStageElement.getBoundingClientRect();
      this.moveChartFromMinimap(
        dragState.startLeft + (event.clientX - dragState.startClientX) - stageRect.left,
        dragState.startTop + (event.clientY - dragState.startClientY) - stageRect.top,
        dragState.viewportWidth,
        dragState.viewportHeight
      );
    },
minimapEndHandler: function () {
      const chartElement = this.chart;
      const minimapMoveBoundHandler = chartElement ? getState(chartElement, 'minimapMoveBoundHandler') : null;
      const minimapEndBoundHandler = chartElement ? getState(chartElement, 'minimapEndBoundHandler') : null;

      if (minimapMoveBoundHandler) {
        getDocument().removeEventListener('mousemove', minimapMoveBoundHandler);
        setState(chartElement, 'minimapMoveBoundHandler', null);
      }
      if (minimapEndBoundHandler) {
        getDocument().removeEventListener('mouseup', minimapEndBoundHandler);
        setState(chartElement, 'minimapEndBoundHandler', null);
      }
      if (chartElement) {
        setState(chartElement, 'minimapDragState', null);
      }
    },
moveChartFromMinimap: function (stageLeft, stageTop, viewportWidth, viewportHeight) {
      const chartElement = this.chart;
      const chartContainerElement = this.chartContainer;
      const minimapStageElement = chartElement ? getState(chartElement, 'minimapStageElement') : null;
      const minimapScale = chartElement ? getState(chartElement, 'minimapScale') : null;
      const minimapOffsetX = chartElement ? getState(chartElement, 'minimapOffsetX') : 0;
      const minimapOffsetY = chartElement ? getState(chartElement, 'minimapOffsetY') : 0;
      const minimapContentWidth = chartElement ? getState(chartElement, 'minimapContentWidth') : 0;
      const minimapContentHeight = chartElement ? getState(chartElement, 'minimapContentHeight') : 0;
      const chartTransform = getChartTransform(chartElement);
      const chartRect = chartElement ? chartElement.getBoundingClientRect() : null;
      const containerRect = chartContainerElement ? chartContainerElement.getBoundingClientRect() : null;
      let localViewportWidth;
      let localViewportHeight;
      let localLeft;
      let localTop;
      let transformedRect;

      if (!chartElement || !chartContainerElement || !minimapStageElement || !minimapScale || !chartRect || !containerRect) {
        return;
      }

      localViewportWidth = viewportWidth / minimapScale;
      localViewportHeight = viewportHeight / minimapScale;
      localLeft = clampValue((stageLeft - minimapOffsetX) / minimapScale, 0, Math.max(minimapContentWidth - localViewportWidth, 0));
      localTop = clampValue((stageTop - minimapOffsetY) / minimapScale, 0, Math.max(minimapContentHeight - localViewportHeight, 0));
      applyChartTransform(chartElement, chartTransform, chartTransform.scale, chartTransform.translateX, chartTransform.translateY);
      transformedRect = chartElement.getBoundingClientRect();
      applyChartTransform(chartElement, chartTransform, chartTransform.scale,
        chartTransform.translateX + containerRect.left - (localLeft * chartTransform.scale) - transformedRect.left,
        chartTransform.translateY + containerRect.top - (localTop * chartTransform.scale) - transformedRect.top);
      this.scheduleMinimapUpdate();
    },
scheduleMinimapUpdate: function (forceRefresh) {
      const chart = this.chart;
      if (!chart || !this.options.minimap || !getState(chart, 'minimapElement')) {
        return;
      }
      setState(chart, 'minimapNeedsRefresh', !!forceRefresh || !!getState(chart, 'minimapNeedsRefresh'));
      if (getState(chart, 'minimapFrame') !== null && getState(chart, 'minimapFrame') !== undefined) {
        return;
      }
      const schedule = getWindow().requestAnimationFrame
        ? getWindow().requestAnimationFrame.bind(getWindow())
        : function (callback) { return getWindow().setTimeout(callback, 0); };
      setState(chart, 'minimapFrame', schedule(function () {
        setState(chart, 'minimapFrame', null);
        const refresh = getState(chart, 'minimapNeedsRefresh');
        setState(chart, 'minimapNeedsRefresh', false);
        if (this.chart === chart && this.options.minimap) {
          this.updateMinimap(refresh);
        }
      }.bind(this)));
    },
updateMinimap: function (forceRefresh) {
      const chartElement = this.chart;
      const chartContainerElement = this.chartContainer;
      if (!this.options || !this.options.minimap || !chartElement || !chartContainerElement
        || !getState(chartElement, 'minimapElement')) {
        return;
      }
      const minimapStageElement = chartElement ? getState(chartElement, 'minimapStageElement') : null;
      const minimapContentElement = chartElement ? getState(chartElement, 'minimapContentElement') : null;
      const minimapViewportElement = chartElement ? getState(chartElement, 'minimapViewportElement') : null;
      const chartTransform = getChartTransform(chartElement);
      const chartRect = chartElement ? chartElement.getBoundingClientRect() : null;
      const containerRect = chartContainerElement ? chartContainerElement.getBoundingClientRect() : null;
      let contentWidth;
      let contentHeight;
      let stageWidth;
      let stageHeight;
      let minimapScale;
      let minimapOffsetX;
      let minimapOffsetY;
      let viewportLeft;
      let viewportTop;
      let viewportWidth;
      let viewportHeight;

      if (!this.options || !this.options.minimap || !chartElement || !chartContainerElement || !minimapStageElement || !minimapContentElement || !minimapViewportElement || !chartRect || !containerRect) {
        return;
      }

      contentWidth = chartTransform.scale !== 0 && chartRect.width
        ? chartRect.width / chartTransform.scale
        : (chartElement.scrollWidth || chartElement.offsetWidth || 1);
      contentHeight = chartTransform.scale !== 0 && chartRect.height
        ? chartRect.height / chartTransform.scale
        : (chartElement.scrollHeight || chartElement.offsetHeight || 1);
      stageWidth = minimapStageElement.clientWidth || 180;
      stageHeight = minimapStageElement.clientHeight || 120;
      minimapScale = Math.min(stageWidth / Math.max(contentWidth, 1), stageHeight / Math.max(contentHeight, 1));
      minimapOffsetX = (stageWidth - (contentWidth * minimapScale)) / 2;
      minimapOffsetY = (stageHeight - (contentHeight * minimapScale)) / 2;
      if (forceRefresh || !minimapContentElement.firstElementChild) {
        renderMinimapNodes(chartElement, minimapContentElement, chartRect, chartTransform.scale || 1);
      }
      const minimapElement = getState(chartElement, 'minimapElement');
      minimapElement.style.transform = 'translate(' + chartContainerElement.scrollLeft + 'px, ' + chartContainerElement.scrollTop + 'px)';

      minimapContentElement.style.width = contentWidth + 'px';
      minimapContentElement.style.height = contentHeight + 'px';
      minimapContentElement.style.transformOrigin = '0 0';
      minimapContentElement.style.transform = 'translate(' + minimapOffsetX + 'px, ' + minimapOffsetY + 'px) scale(' + minimapScale + ')';

      viewportLeft = clampValue((containerRect.left - chartRect.left) / chartTransform.scale, 0, Math.max(contentWidth, 0));
      viewportTop = clampValue((containerRect.top - chartRect.top) / chartTransform.scale, 0, Math.max(contentHeight, 0));
      viewportWidth = Math.min(contentWidth, containerRect.width / chartTransform.scale);
      viewportHeight = Math.min(contentHeight, containerRect.height / chartTransform.scale);

      minimapViewportElement.style.width = Math.max(viewportWidth * minimapScale, 12) + 'px';
      minimapViewportElement.style.height = Math.max(viewportHeight * minimapScale, 12) + 'px';
      minimapViewportElement.style.transform = 'translate(' + (minimapOffsetX + (viewportLeft * minimapScale)) + 'px, ' + (minimapOffsetY + (viewportTop * minimapScale)) + 'px)';

      setState(chartElement, 'minimapScale', minimapScale);
      setState(chartElement, 'minimapOffsetX', minimapOffsetX);
      setState(chartElement, 'minimapOffsetY', minimapOffsetY);
      setState(chartElement, 'minimapContentWidth', contentWidth);
      setState(chartElement, 'minimapContentHeight', contentHeight);
    }
};

const viewportMethods = {
panStartHandler: function (e) {
      const orgChart = this;
      const nativeEvent = e.originalEvent || e;
      const chartElement = getElement(e.chart || nativeEvent.currentTarget);
      const targetElement = getElement(nativeEvent.target);
      if (!chartElement) {
        return;
      }
      this.panEndHandler({ chart: chartElement });
      if ((targetElement && typeof targetElement.closest === 'function' && targetElement.closest('.node')) || (nativeEvent.touches && nativeEvent.touches.length > 1)) {
        setState(chartElement, 'panning', false);
        return;
      } else {
        chartElement.style.cursor = 'move';
        setState(chartElement, 'panning', true);
      }
      const chartTransform = getChartTransform(chartElement);
      const point = nativeEvent.targetTouches ? nativeEvent.targetTouches[0] : nativeEvent;
      const startX = typeof point.pageX === 'number' ? point.pageX : point.clientX;
      const startY = typeof point.pageY === 'number' ? point.pageY : point.clientY;
      const beforeRect = chartElement.getBoundingClientRect();
      applyChartTransform(chartElement, chartTransform, chartTransform.scale, chartTransform.translateX, chartTransform.translateY);
      const afterRect = chartElement.getBoundingClientRect();
      chartTransform.translateX += beforeRect.left - afterRect.left;
      chartTransform.translateY += beforeRect.top - afterRect.top;
      applyChartTransform(chartElement, chartTransform, chartTransform.scale, chartTransform.translateX, chartTransform.translateY);
      const panMoveHandler = function (event) {
        if (!getState(chartElement, 'panning') || (event.targetTouches && event.targetTouches.length !== 1)) {
          return;
        }
        const currentPoint = event.targetTouches ? event.targetTouches[0] : event;
        const currentX = typeof currentPoint.pageX === 'number' ? currentPoint.pageX : currentPoint.clientX;
        const currentY = typeof currentPoint.pageY === 'number' ? currentPoint.pageY : currentPoint.clientY;
        applyChartTransform(chartElement, chartTransform, chartTransform.scale,
          chartTransform.translateX + currentX - startX, chartTransform.translateY + currentY - startY);
        orgChart.scheduleMinimapUpdate();
      };

      setState(chartElement, 'panMoveHandler', panMoveHandler);
      chartElement.addEventListener('mousemove', panMoveHandler);
      chartElement.addEventListener('touchmove', panMoveHandler);
    },
panEndHandler: function (e) {
      const nativeEvent = e.originalEvent || e;
      const chartElement = getElement(e.chart || nativeEvent.chart || nativeEvent.currentTarget);
      let panMoveHandler;

      if (!chartElement) {
        return;
      }

      if (getState(chartElement, 'panning') || getState(chartElement, 'panMoveHandler')) {
        panMoveHandler = getState(chartElement, 'panMoveHandler');
        setState(chartElement, 'panning', false);
        chartElement.style.cursor = 'default';
        if (panMoveHandler) {
          chartElement.removeEventListener('mousemove', panMoveHandler);
          chartElement.removeEventListener('touchmove', panMoveHandler);
          setState(chartElement, 'panMoveHandler', null);
        }
      }
    },
bindPan: function () {
      const orgChart = this;
      const chartContainerElement = this.chartContainer;
      const chartElement = this.chart;
      let panStartBoundHandler;
      let panEndBoundHandler;

      if (!chartContainerElement || !chartElement) {
        return;
      }

      this.unbindPan();
      setState(chartElement, 'panOriginalOverflow', chartContainerElement.style.overflow);
      setState(chartElement, 'panManagedOverflow', true);
      chartContainerElement.style.overflow = 'hidden';
      panStartBoundHandler = function (event) {
        orgChart.panStartHandler({
          chart: chartElement,
          originalEvent: event
        });
      };
      panEndBoundHandler = function () {
        orgChart.panEndHandler({
          chart: chartElement
        });
      };

      setState(chartElement, 'panStartBoundHandler', panStartBoundHandler);
      setState(chartElement, 'panEndBoundHandler', panEndBoundHandler);
      chartElement.addEventListener('mousedown', panStartBoundHandler);
      chartElement.addEventListener('touchstart', panStartBoundHandler);
      getDocument().addEventListener('mouseup', panEndBoundHandler);
      getDocument().addEventListener('touchend', panEndBoundHandler);
      getDocument().addEventListener('touchcancel', panEndBoundHandler);
    },
unbindPan: function () {
      const chartContainerElement = this.chartContainer;
      const chartElement = this.chart;
      let panStartBoundHandler;
      let panEndBoundHandler;

      if (!chartContainerElement || !chartElement) {
        return;
      }

      if (getState(chartElement, 'panManagedOverflow')) {
        chartContainerElement.style.overflow = getState(chartElement, 'panOriginalOverflow') || '';
        setState(chartElement, 'panManagedOverflow', false);
      }
      panStartBoundHandler = getState(chartElement, 'panStartBoundHandler');
      panEndBoundHandler = getState(chartElement, 'panEndBoundHandler');
      if (panStartBoundHandler) {
        chartElement.removeEventListener('mousedown', panStartBoundHandler);
        chartElement.removeEventListener('touchstart', panStartBoundHandler);
        setState(chartElement, 'panStartBoundHandler', null);
      }
      if (panEndBoundHandler) {
        getDocument().removeEventListener('mouseup', panEndBoundHandler);
        getDocument().removeEventListener('touchend', panEndBoundHandler);
        getDocument().removeEventListener('touchcancel', panEndBoundHandler);
        setState(chartElement, 'panEndBoundHandler', null);
      }
    },
zoomWheelHandler: function (e) {
      const nativeEvent = e.originalEvent || e;
      const orgChart = e.orgChart;
      const chartContainerElement = orgChart ? orgChart.chartContainer : null;
      const chartContainerRect = chartContainerElement && typeof chartContainerElement.getBoundingClientRect === 'function'
        ? chartContainerElement.getBoundingClientRect()
        : null;
      const hasPointerPosition = nativeEvent && typeof nativeEvent.clientX === 'number' && typeof nativeEvent.clientY === 'number';
      let zoomAnchor = null;

      if (!orgChart || !orgChart.chart || !chartContainerElement) {
        return;
      }

      if (chartContainerRect && hasPointerPosition) {
        if (nativeEvent.clientX < chartContainerRect.left || nativeEvent.clientX > chartContainerRect.right
          || nativeEvent.clientY < chartContainerRect.top || nativeEvent.clientY > chartContainerRect.bottom) {
          return;
        }

        zoomAnchor = {
          x: nativeEvent.clientX,
          y: nativeEvent.clientY
        };
      }

      if (nativeEvent && typeof nativeEvent.preventDefault === 'function') {
        nativeEvent.preventDefault();
      }
      const newScale  = 1 + (nativeEvent.deltaY > 0 ? -0.2 : 0.2);
      orgChart.setChartScale(orgChart.chart, newScale, zoomAnchor);
    },
zoomStartHandler: function (e) {
      let orgChart;
      let chartElement;
      let dist;
      let pinchCenter;
      const nativeEvent = e.originalEvent || e;

      if(nativeEvent.touches && nativeEvent.touches.length === 2) {
        orgChart = e.orgChart;
        chartElement = orgChart.chart;
        if (!chartElement) {
          return;
        }
        setState(chartElement, 'pinching', true);
        dist = orgChart.getPinchDist(nativeEvent);
        pinchCenter = orgChart.getPinchCenter(nativeEvent);
        setState(chartElement, 'pinchDistStart', dist);
        setState(chartElement, 'pinchDistEnd', dist);
        setState(chartElement, 'pinchCenterStart', pinchCenter);
        setState(chartElement, 'pinchCenterEnd', pinchCenter);
      }
    },
zoomingHandler: function (e) {
      const nativeEvent = e.originalEvent || e;
      const orgChart = e.orgChart;
      const chartElement = orgChart.chart;
      let dist;
      let pinchCenter;

      if(chartElement && getState(chartElement, 'pinching') && nativeEvent.touches && nativeEvent.touches.length === 2) {
        dist = orgChart.getPinchDist(nativeEvent);
        pinchCenter = orgChart.getPinchCenter(nativeEvent);
        setState(chartElement, 'pinchDistEnd', dist);
        setState(chartElement, 'pinchCenterEnd', pinchCenter);
      }
    },
zoomEndHandler: function (e) {
      const orgChart = e.orgChart;
      const chartElement = orgChart.chart;
      let diff;
      let pinchCenter;

      if(chartElement && getState(chartElement, 'pinching')) {
        setState(chartElement, 'pinching', false);
        diff = getState(chartElement, 'pinchDistEnd') - getState(chartElement, 'pinchDistStart');
        pinchCenter = getState(chartElement, 'pinchCenterEnd') || getState(chartElement, 'pinchCenterStart') || null;
        if (diff > 0) {
          orgChart.setChartScale(orgChart.chart, 1.2, pinchCenter);
        } else if (diff < 0) {
          orgChart.setChartScale(orgChart.chart, 0.8, pinchCenter);
        }
      }
    },
bindZoom: function () {
      const orgChart = this;
      const chartContainerElement = this.chartContainer;
      const chartElement = this.chart;
      let zoomWheelBoundHandler;
      let zoomStartBoundHandler;
      let zoomingBoundHandler;
      let zoomEndBoundHandler;

      if (!chartContainerElement || !chartElement) {
        return;
      }

      this.unbindZoom();
      zoomWheelBoundHandler = function (event) {
        orgChart.zoomWheelHandler({
          orgChart: orgChart,
          originalEvent: event
        });
      };
      zoomStartBoundHandler = function (event) {
        orgChart.zoomStartHandler({
          orgChart: orgChart,
          originalEvent: event
        });
      };
      zoomingBoundHandler = function (event) {
        orgChart.zoomingHandler({
          orgChart: orgChart,
          originalEvent: event
        });
      };
      zoomEndBoundHandler = function () {
        orgChart.zoomEndHandler({
          orgChart: orgChart
        });
      };

      setState(chartElement, 'zoomWheelBoundHandler', zoomWheelBoundHandler);
      setState(chartElement, 'zoomStartBoundHandler', zoomStartBoundHandler);
      setState(chartElement, 'zoomingBoundHandler', zoomingBoundHandler);
      setState(chartElement, 'zoomEndBoundHandler', zoomEndBoundHandler);
      chartContainerElement.addEventListener('wheel', zoomWheelBoundHandler);
      chartContainerElement.addEventListener('touchstart', zoomStartBoundHandler);
      getDocument().addEventListener('touchmove', zoomingBoundHandler);
      getDocument().addEventListener('touchend', zoomEndBoundHandler);
    },
unbindZoom: function () {
      const chartContainerElement = this.chartContainer;
      const chartElement = this.chart;
      let zoomWheelBoundHandler;
      let zoomStartBoundHandler;
      let zoomingBoundHandler;
      let zoomEndBoundHandler;

      if (!chartContainerElement || !chartElement) {
        return;
      }

      zoomWheelBoundHandler = getState(chartElement, 'zoomWheelBoundHandler');
      zoomStartBoundHandler = getState(chartElement, 'zoomStartBoundHandler');
      zoomingBoundHandler = getState(chartElement, 'zoomingBoundHandler');
      zoomEndBoundHandler = getState(chartElement, 'zoomEndBoundHandler');
      if (zoomWheelBoundHandler) {
        chartContainerElement.removeEventListener('wheel', zoomWheelBoundHandler);
        setState(chartElement, 'zoomWheelBoundHandler', null);
      }
      if (zoomStartBoundHandler) {
        chartContainerElement.removeEventListener('touchstart', zoomStartBoundHandler);
        setState(chartElement, 'zoomStartBoundHandler', null);
      }
      if (zoomingBoundHandler) {
        getDocument().removeEventListener('touchmove', zoomingBoundHandler);
        setState(chartElement, 'zoomingBoundHandler', null);
      }
      if (zoomEndBoundHandler) {
        getDocument().removeEventListener('touchend', zoomEndBoundHandler);
        setState(chartElement, 'zoomEndBoundHandler', null);
      }
    },
getPinchDist: function (e) {
      const nativeEvent = e.originalEvent || e;

      return Math.sqrt((nativeEvent.touches[0].clientX - nativeEvent.touches[1].clientX) * (nativeEvent.touches[0].clientX - nativeEvent.touches[1].clientX) +
      (nativeEvent.touches[0].clientY - nativeEvent.touches[1].clientY) * (nativeEvent.touches[0].clientY - nativeEvent.touches[1].clientY));
    },
getPinchCenter: function (e) {
      const nativeEvent = e.originalEvent || e;

      return {
        x: (nativeEvent.touches[0].clientX + nativeEvent.touches[1].clientX) / 2,
        y: (nativeEvent.touches[0].clientY + nativeEvent.touches[1].clientY) / 2
      };
    },
setChartScale: function (chartEl, newScale, zoomAnchor) {
      const chartElement = getElement(chartEl);
      const chartContainerElement = this.chartContainer;
      let opts;
      let chartRect;
      let chartTransform;
      let transformedRect;
      let targetScale = 1;
      let containerRect;
      let targetTranslateX;
      let targetTranslateY;

      if (!chartElement) {
        return;
      }

      opts = getState(chartElement, 'options');
      chartTransform = getChartTransform(chartElement);

      if (!Number.isFinite(newScale) || newScale <= 0) {
        return;
      }
      targetScale = clampValue(chartTransform.scale * newScale, opts.zoomoutLimit, opts.zoominLimit);
      if (targetScale === chartTransform.scale) {
        return;
      }

      targetTranslateX = chartTransform.translateX;
      targetTranslateY = chartTransform.translateY;
      chartRect = typeof chartElement.getBoundingClientRect === 'function'
        ? chartElement.getBoundingClientRect()
        : null;
      if (!zoomAnchor && chartContainerElement && typeof chartContainerElement.getBoundingClientRect === 'function') {
        containerRect = chartContainerElement.getBoundingClientRect();
        zoomAnchor = {
          x: containerRect.left + (containerRect.width / 2),
          y: containerRect.top + (containerRect.height / 2)
        };
      }
      applyChartTransform(chartElement, chartTransform, targetScale, targetTranslateX, targetTranslateY);
      if (zoomAnchor && chartRect && typeof zoomAnchor.x === 'number' && typeof zoomAnchor.y === 'number' && chartTransform.scale !== 0) {
        const scaleRatio = targetScale / chartTransform.scale;
        transformedRect = chartElement.getBoundingClientRect();
        targetTranslateX += zoomAnchor.x + ((chartRect.left - zoomAnchor.x) * scaleRatio) - transformedRect.left;
        targetTranslateY += zoomAnchor.y + ((chartRect.top - zoomAnchor.y) * scaleRatio) - transformedRect.top;
      }

      applyChartTransform(chartElement, chartTransform, targetScale, targetTranslateX, targetTranslateY);
      this.scheduleMinimapUpdate();
    }
};

function collectHierarchy(chart, node, includeNodeData) {
    const result = {
        id: node.id, ...(includeNodeData ? getState(node, 'nodeData') : {})
    };
    const children = chart.getChildren(node);
    if (children.length) {
        result.children = children.map(child => collectHierarchy(chart, child, includeNodeData));
    }
    return result;
}
const datasourceMethods = {
    buildJsonDS: function (liEl) {
        const orgChart = this;
        const liElement = getElement(liEl);
        let childListElement;
        if (!liElement) {
            return {};
        }
        childListElement = childrenOf(liElement).find(function (childEl) {
            return childEl.tagName === 'UL';
        }) || null;
        const jsonNodeData = {
            name: (liElement.firstChild?.textContent ?? '').trim(), ...getDatasetSnapshot(liElement)
        };
        if (childListElement) {
            childrenOf(childListElement).forEach(function (childEl) {
                if (childEl.tagName !== 'LI') {
                    return;
                }
                if (!jsonNodeData.children) {
                    jsonNodeData.children = [];
                }
                jsonNodeData.children.push(orgChart.buildJsonDS(childEl));
            });
        }
        return jsonNodeData;
    },
    loopChart: function (chartEl, includeNodeData) {
        const chartElement = getElement(chartEl);
        let nodeElement;
        includeNodeData = (includeNodeData !== null && includeNodeData !== undefined) ? includeNodeData : false;
        if (!chartElement) {
            return {};
        }
        nodeElement = chartElement.classList && chartElement.classList.contains('node')
            ? chartElement
            : chartElement.classList && chartElement.classList.contains('hierarchy')
                ? childrenOf(chartElement).find(function (childEl) {
                    return childEl.classList && childEl.classList.contains('node');
                })
                : chartElement.querySelector('.node');
        if (!nodeElement || !isHtmlElement(nodeElement)) {
            return {};
        }
        return collectHierarchy(this, nodeElement, includeNodeData);
    },
    //
    getGraph: function () {
        if (!this.graph)
            throw new Error('getGraph() requires a graph datasource');
        return { nodes: this.graph.data.nodes.map(node => ({ ...node })), edges: this.graph.data.edges.map(edge => ({ ...edge })) };
    },
    getEdges: function (filter = {}) {
        if (!this.graph)
            throw new Error('getEdges() requires a graph datasource');
        return this.graph.data.edges.filter(edge => (filter.from === undefined || String(filter.from) === String(edge.from)) &&
            (filter.to === undefined || String(filter.to) === String(edge.to)) &&
            (filter.kind === undefined || filter.kind === edge.kind)).map(edge => ({ ...edge }));
    },
    getParents: function (node) {
        if (this.graph) {
            const v = this.graph.byId.get(node.id);
            if (!v || this.nodeIndex.get(v.data) !== node)
                return [];
            return Array.from(v.parents, parent => this.nodeIndex.get(parent.data));
        }
        const parent = this.getParent(node);
        return parent ? [parent] : [];
    },
    getHierarchy: function (includeNodeData = false) {
        if (this.graph)
            return 'Error: graph data has no single hierarchy; use getGraph()';
        const chartElement = this.chart;
        let nodeElements;
        includeNodeData = (includeNodeData !== null && includeNodeData !== undefined) ? includeNodeData : false;
        if (!chartElement) {
            return 'Error: orgchart does not exist';
        }
        else {
            nodeElements = chartElement ? findAll(chartElement, '.node') : [];
            if (!nodeElements.length) {
                return 'Error: nodes do not exist';
            }
            else {
                if (nodeElements.some(function (nodeEl) { return !nodeEl.id; })) {
                    return 'Error: All nodes of orghcart to be exported must have data-id attribute!';
                }
            }
        }
        const datasource = getState(chartElement, 'datasource');
        if (Array.isArray(datasource)) {
            const exportFamily = (groups) => groups.map(group => group.map(data => {
                const node = this.nodeIndex.get(data);
                if (!node)
                    throw new Error('Missing rendered family member');
                const result = {
                    ...(includeNodeData ? getState(node, 'nodeData') : {}), id: node.id
                };
                if (data.children && data.children.length) {
                    result.children = isFamilySource(data.children) ? exportFamily(data.children)
                        // loopChart preserves the empty placeholder for an unrendered child.
                        : data.children.map(childData => this.loopChart(this.nodeIndex.get(childData), includeNodeData));
                }
                return result;
            }));
            return exportFamily(datasource);
        }
        return collectHierarchy(this, nodeElements[0], includeNodeData);
    },
    getFlatDatasource: function () {
        const hierarchy = this.getHierarchy(true);
        if (typeof hierarchy === 'string') {
            return hierarchy;
        }
        const records = [];
        const nodeId = this.options.nodeId;
        let familyIndex = 0;
        const flatten = function (data, parentId, familyId) {
            if (Array.isArray(data)) {
                data.forEach(function (group) {
                    const groupId = 'family-' + (++familyIndex);
                    group.forEach(function (member) {
                        flatten(member, parentId, groupId);
                    });
                });
                return;
            }
            const record = Object.assign({}, data, { parent_id: parentId });
            delete record.children;
            delete record.level;
            delete record.parentId;
            if (familyId !== undefined) {
                record.family_id = familyId;
            }
            records.push(record);
            const id = data[nodeId];
            const childParentId = typeof id === 'number' || typeof id === 'string' ? id : data.id;
            (data.children || []).forEach(function (child) {
                flatten(Array.isArray(child) ? [child] : child, childParentId, undefined);
            });
        };
        flatten(hierarchy, null, undefined);
        return records;
    },
    // detect the exist/display state of related node
    getNodeState: function (nodeEl, relation) {
        const nodeElement = getElement(nodeEl);
        if (!nodeElement || !nodeElement.classList || !nodeElement.classList.contains('node')) {
            return { 'exist': false, 'visible': false };
        }
        relation = relation || 'self';
        if (relation === 'parent') {
            if (this.graph) {
                const parents = this.getParents(nodeElement);
                return { exist: parents.length > 0, visible: parents.some(parent => !parent.closest('.hidden')) };
            }
            const parentElement = this.getParent(nodeElement);
            return { exist: !!parentElement, visible: !!parentElement && this.getNodeState(parentElement).visible };
        }
        else if (relation === 'children') {
            const childElements = this.getChildren(nodeElement);
            const childContainer = getChildNodesContainer(nodeElement);
            return {
                exist: childElements.length > 0 || !!childContainer,
                visible: childElements.length > 0
                    ? childElements.some(function (childElement) { return this.getNodeState(childElement).visible; }, this)
                    : !!childContainer && !childContainer.closest('.hidden') && this.getNodeState(nodeElement).visible
            };
        }
        else if (relation === 'siblings') {
            const siblingElements = this.getSiblings(nodeElement);
            return {
                exist: siblingElements.length > 0,
                visible: siblingElements.length > 0
                    && siblingElements.every(function (siblingElement) { return this.getNodeState(siblingElement).visible; }, this)
            };
        }
        const collapsedCompactAncestor = nodeElement.parentElement
            ? nodeElement.parentElement.closest('.node.compact:not(.looseMode)') : null;
        return { exist: true, visible: !nodeElement.closest('.hidden') && !collapsedCompactAncestor };
    },
    getParent: function (nodeEl) {
        return this.getRelatedNodes(nodeEl, 'parent');
    },
    getChildren: function (nodeEl) {
        return this.getRelatedNodes(nodeEl, 'children');
    },
    getSiblings: function (nodeEl) {
        return this.getRelatedNodes(nodeEl, 'siblings');
    },
    getRelatedNodes,
};
function getRelatedNodes(nodeEl, relation) {
    const nodeElement = getElement(nodeEl);
    let nodesContainerEl;
    let childNodesContainerElement;
    let hierarchyEl;
    if (!nodeElement || !nodeElement.classList || !nodeElement.classList.contains('node')) {
        return relation === 'parent' ? null : [];
    }
    if (this.graph) {
        const v = this.graph.byId.get(nodeElement.id);
        if (!v || this.nodeIndex.get(v.data) !== nodeElement)
            return relation === 'parent' ? null : [];
        if (relation === 'parent')
            return v.parents.size === 1 ? this.getParents(nodeElement)[0] : null;
        const related = relation === 'children' ? v.children.keys() : new Set(Array.from(v.parents).flatMap(p => Array.from(p.children.keys())).filter(s => s !== v));
        return Array.from(related, peer => this.nodeIndex.get(peer.data));
    }
    if (relation === 'parent') {
        if (nodeElement.parentElement && nodeElement.parentElement.classList.contains('node')) {
            return nodeElement.parentElement;
        }
        nodesContainerEl = nodeElement.closest('.nodes');
        const parentData = nodesContainerEl ? getState(nodesContainerEl, 'parentData') : null;
        if (parentData) {
            return this.nodeIndex.get(parentData) || null;
        }
        const previous = nodesContainerEl?.previousElementSibling ?? null;
        return isHtmlElement(previous) ? previous : null;
    }
    else if (relation === 'children') {
        const nestedNodeElements = childrenOf(nodeElement).filter(function (childElement) {
            return childElement.classList.contains('node');
        });
        if (nestedNodeElements.length) {
            return nestedNodeElements.filter(isHtmlElement);
        }
        childNodesContainerElement = getChildNodesContainer(nodeElement);
        if (!childNodesContainerElement) {
            return [];
        }
        return childrenOf(childNodesContainerElement).filter(function (childEl) {
            return childEl.classList && childEl.classList.contains('hierarchy');
        }).flatMap(function (childHierarchyEl) {
            return childrenOf(childHierarchyEl).filter(isHtmlElement).filter(function (element) { return element.classList.contains('node'); });
        });
    }
    else if (relation === 'siblings') {
        if (nodeElement.parentElement && nodeElement.parentElement.classList.contains('node')) {
            return childrenOf(nodeElement.parentElement).filter(isHtmlElement).filter(function (siblingElement) {
                return siblingElement !== nodeElement && siblingElement.classList.contains('node');
            });
        }
        hierarchyEl = nodeElement.closest('.hierarchy');
        if (!hierarchyEl || !hierarchyEl.parentElement) {
            return [];
        }
        return childrenOf(hierarchyEl.parentElement).filter(function (siblingEl) {
            return siblingEl.classList.contains('hierarchy');
        }).flatMap(function (siblingHierarchyEl) {
            return childrenOf(siblingHierarchyEl).filter(isHtmlElement).filter(function (element) {
                return element !== nodeElement && element.classList.contains('node');
            });
        });
    }
    return [];
}
const visibilityMethods = {
    hideParentEnd: function (event) {
        const nativeEvent = event.originalEvent || event;
        const animatedNodeElement = getElement(event.animatedNode || nativeEvent.animatedNode || nativeEvent.target);
        const parentElement = getElement(event.parent || nativeEvent.parent);
        if (animatedNodeElement && animatedNodeElement.classList) {
            animatedNodeElement.classList.remove('sliding');
        }
        if (parentElement && parentElement.classList) {
            parentElement.classList.add('hidden');
        }
    },
    // recursively hide the ancestor node and sibling nodes of the specified node
    hideParent: function (nodeEl) {
        requireTree(this);
        const nodeElement = getElement(nodeEl);
        let parentEl;
        let chartElement;
        let hierarchyElement;
        if (!nodeElement) {
            return;
        }
        parentEl = this.getParent(nodeElement);
        chartElement = nodeElement.closest('.orgchart');
        hierarchyElement = nodeElement.closest('.hierarchy');
        if (parentEl && parentEl.querySelector && parentEl.querySelector('.spinner')) {
            if (chartElement) {
                setState(chartElement, 'inAjax', false);
            }
        }
        if (this.getNodeState(nodeElement, 'siblings').visible) {
            this.hideSiblings(nodeElement);
        }
        if (hierarchyElement) {
            hierarchyElement.classList.add('isAncestorsCollapsed');
        }
        if (!parentEl)
            return;
        if (this.getNodeState(parentEl).visible) {
            parentEl.classList.add('sliding', 'slide-down');
            waitForTransition(parentEl, function (event) {
                event.animatedNode = parentEl;
                event.parent = parentEl;
                visibilityMethods.hideParentEnd(event);
            });
        }
        if (this.getNodeState(parentEl, 'parent').visible) {
            this.hideParent(parentEl);
        }
    },
    showParentEnd: function (event) {
        const nativeEvent = event.originalEvent || event;
        const animatedNodeElement = getElement(event.animatedNode || nativeEvent.animatedNode || nativeEvent.target);
        const nodeElement = getElement(event.node || nativeEvent.node);
        if (animatedNodeElement && animatedNodeElement.classList) {
            animatedNodeElement.classList.remove('sliding');
        }
        this.refreshNodeControls(nodeElement);
    },
    // show the parent node of the specified node
    showParent: function (nodeEl) {
        requireTree(this);
        const orgChart = this;
        const nodeElement = getElement(nodeEl);
        let parentEl;
        let hierarchyElement;
        if (!nodeElement) {
            return;
        }
        parentEl = this.getParent(nodeElement);
        hierarchyElement = nodeElement.closest('.hierarchy');
        if (parentEl && parentEl.classList) {
            parentEl.classList.remove('hidden');
        }
        if (hierarchyElement) {
            hierarchyElement.classList.remove('isAncestorsCollapsed');
        }
        this.repaint(parentEl);
        if (parentEl && parentEl.classList) {
            parentEl.classList.add('sliding');
            parentEl.classList.remove('slide-down');
            waitForTransition(parentEl, function (event) {
                event.animatedNode = parentEl;
                event.node = nodeElement;
                orgChart.showParentEnd(event);
            });
        }
    },
    stopAjax: function (nodeLevelEl) {
        const nodeLevelElement = getElement(nodeLevelEl);
        let chartElement;
        if (!nodeLevelElement || !nodeLevelElement.querySelector('.spinner')) {
            return;
        }
        chartElement = nodeLevelElement.closest('.orgchart');
        if (chartElement) {
            setState(chartElement, 'inAjax', false);
        }
    },
    isVisibleNode: function (index, elem) {
        return this.getNodeState(elem).visible;
    },
    isCompactDescendant: function (index, elem) {
        return !!(elem && elem.parentElement && elem.parentElement.matches('.node.compact'));
    },
    // do some necessary cleanup tasks when hide animation is finished
    hideChildrenEnd: function (event) {
        const nativeEvent = event.originalEvent || event;
        const nodeElement = getElement(event.node || nativeEvent.node);
        const animatedNodeElements = event.animatedNodes || nativeEvent.animatedNodes;
        getElements(animatedNodeElements).forEach(function (animatedNodeEl) {
            let lowerNodesElement;
            if (animatedNodeEl.classList) {
                animatedNodeEl.classList.remove('sliding');
            }
            lowerNodesElement = animatedNodeEl && typeof animatedNodeEl.closest === 'function'
                ? animatedNodeEl.closest('.nodes')
                : null;
            if (lowerNodesElement && lowerNodesElement.classList) {
                lowerNodesElement.classList.add('hidden');
            }
        });
        this.refreshNodeControls(nodeElement);
    },
    // recursively hide the descendant nodes of the specified node
    hideChildren: function (nodeEl) {
        if (this.graph) {
            setGraphCollapsed(this, nodeEl, true);
            return;
        }
        const orgChart = this;
        const nodeElement = getElement(nodeEl);
        let hierarchyElement;
        let lowerLevelElement;
        let animatedNodeElements;
        let isVerticalDesc;
        if (!nodeElement) {
            return;
        }
        hierarchyElement = nodeElement.closest('.hierarchy');
        lowerLevelElement = getChildNodesContainer(nodeElement);
        if (!lowerLevelElement) {
            return;
        }
        if (hierarchyElement) {
            hierarchyElement.classList.add('isChildrenCollapsed');
        }
        this.stopAjax(lowerLevelElement);
        animatedNodeElements = findAll(lowerLevelElement, '.node').filter(function (visibleNodeEl, index) {
            return this.isVisibleNode(index, visibleNodeEl) && !this.isCompactDescendant(index, visibleNodeEl);
        }, this);
        isVerticalDesc = lowerLevelElement.classList.contains('vertical');
        if (!isVerticalDesc) {
            animatedNodeElements.forEach(function (animatedNodeEl) {
                const animatedHierarchyElement = animatedNodeEl.closest('.hierarchy');
                if (animatedHierarchyElement) {
                    animatedHierarchyElement.classList.add('isCollapsedDescendant');
                }
            });
        }
        if (lowerLevelElement.classList.contains('vertical') || lowerLevelElement.querySelector('.vertical')) {
            animatedNodeElements.forEach(function (animatedNodeEl) {
                findAll(animatedNodeEl, '.' + this.options.icons.expanded).forEach(function (expandedIconEl) {
                    expandedIconEl.classList.remove(this.options.icons.expanded);
                    expandedIconEl.classList.add(this.options.icons.collapsed);
                }, this);
            }, this);
        }
        this.repaint(animatedNodeElements[0]);
        animatedNodeElements.forEach(function (animatedNodeEl) {
            animatedNodeEl.classList.add('sliding', 'slide-up');
        });
        if (animatedNodeElements[0]) {
            waitForTransition(animatedNodeElements[0], function (event) {
                event.node = nodeElement;
                event.animatedNodes = animatedNodeElements;
                orgChart.hideChildrenEnd(event);
            });
        }
    },
    //
    showChildrenEnd: function (event) {
        const nativeEvent = event.originalEvent || event;
        const nodeElement = getElement(event.node || nativeEvent.node);
        const animatedNodeElements = event.animatedNodes || nativeEvent.animatedNodes;
        getElements(animatedNodeElements).forEach(function (animatedNodeEl) {
            if (animatedNodeEl.classList) {
                animatedNodeEl.classList.remove('sliding');
            }
        });
        this.refreshNodeControls(nodeElement);
    },
    // show the children nodes of the specified node
    showChildren: function (nodeEl) {
        if (this.graph) {
            setGraphCollapsed(this, nodeEl, false);
            return;
        }
        const orgChart = this;
        const nodeElement = getElement(nodeEl);
        let hierarchyElement;
        let levelsElement;
        let isVerticalDesc;
        let animatedNodeElements;
        if (!nodeElement) {
            return;
        }
        hierarchyElement = nodeElement.closest('.hierarchy');
        levelsElement = getChildNodesContainer(nodeElement);
        if (!levelsElement) {
            return;
        }
        if (hierarchyElement) {
            hierarchyElement.classList.remove('isChildrenCollapsed');
        }
        const wasHidden = levelsElement.classList.contains('hidden');
        levelsElement.classList.remove('hidden');
        isVerticalDesc = levelsElement.classList.contains('vertical');
        animatedNodeElements = isVerticalDesc
            ? findAll(levelsElement, '.node').filter(function (visibleNodeEl, index) {
                return this.isVisibleNode(index, visibleNodeEl);
            }, this)
            : this.getChildren(nodeElement).filter(function (visibleNodeEl, index) {
                return this.isVisibleNode(index, visibleNodeEl);
            }, this);
        if (!isVerticalDesc) {
            animatedNodeElements.forEach(function (animatedNodeEl) {
                const animatedHierarchyElement = animatedNodeEl.closest('.hierarchy');
                if (animatedHierarchyElement && !animatedNodeEl.matches(':only-child')) {
                    animatedHierarchyElement.classList.add('isChildrenCollapsed');
                }
                if (animatedHierarchyElement) {
                    animatedHierarchyElement.classList.remove('isCollapsedDescendant');
                }
            });
        }
        // A branch initially hidden by data.collapsed has never run a closing transition.
        if (wasHidden) animatedNodeElements.forEach(node => node.classList.add('slide-up'));
        this.repaint(animatedNodeElements[0]);
        animatedNodeElements.forEach(function (animatedNodeEl) {
            animatedNodeEl.classList.add('sliding');
            animatedNodeEl.classList.remove('slide-up');
        });
        if (animatedNodeElements[0]) {
            waitForTransition(animatedNodeElements[0], function (event) {
                event.node = nodeElement;
                event.animatedNodes = animatedNodeElements;
                orgChart.showChildrenEnd(event);
            });
        }
    },
    //
    hideSiblingsEnd: function (event) {
        const orgChart = this;
        const nativeEvent = event.originalEvent || event;
        const nodeElement = getElement(event.node || nativeEvent.node);
        const nodeContainerElement = getElement(event.nodeContainer || nativeEvent.nodeContainer);
        let direction = typeof event.direction !== 'undefined' ? event.direction : nativeEvent.direction;
        const animatedNodeElements = event.animatedNodes || nativeEvent.animatedNodes;
        if (typeof direction === 'undefined') {
            direction = nativeEvent.direction;
        }
        let siblingElements = [];
        let currentSiblingElement;
        if (nodeContainerElement) {
            if (direction === 'left') {
                currentSiblingElement = nodeContainerElement.previousElementSibling;
                while (currentSiblingElement) {
                    if (!currentSiblingElement.classList.contains('hidden')) {
                        siblingElements.push(currentSiblingElement);
                    }
                    currentSiblingElement = currentSiblingElement.previousElementSibling;
                }
            }
            else if (direction === 'right') {
                currentSiblingElement = nodeContainerElement.nextElementSibling;
                while (currentSiblingElement) {
                    if (!currentSiblingElement.classList.contains('hidden')) {
                        siblingElements.push(currentSiblingElement);
                    }
                    currentSiblingElement = currentSiblingElement.nextElementSibling;
                }
            }
            else if (nodeContainerElement.parentElement) {
                siblingElements = childrenOf(nodeContainerElement.parentElement).filter(function (childEl) {
                    return childEl !== nodeContainerElement;
                });
            }
        }
        getElements(animatedNodeElements).forEach(function (animatedNodeEl) {
            if (animatedNodeEl.classList) {
                animatedNodeEl.classList.remove('sliding');
            }
        });
        siblingElements.forEach(function (siblingElement) {
            findAll(siblingElement, '.node').filter(function (siblingNodeEl) {
                return siblingNodeEl.parentElement !== siblingElement && orgChart.isVisibleNode(0, siblingNodeEl);
            })
                .forEach(function (siblingNodeEl) {
                siblingNodeEl.classList.remove('slide-left', 'slide-right');
                if (!orgChart.options.compact) {
                    siblingNodeEl.classList.add('slide-up');
                }
            });
            findAll(siblingElement, '.nodes, .vertical').forEach(function (descendantEl) {
                descendantEl.classList.add('hidden');
            });
            siblingElement.classList.add('hidden');
        });
        getElements(event.siblingNodes || nativeEvent.siblingNodes).forEach(function (siblingNodeEl) {
            siblingNodeEl.classList.add('hidden');
        });
        if (nodeElement && this.isInAction(nodeElement)) {
            this.switchHorizontalArrow(nodeElement);
        }
    },
    // hide the sibling nodes of the specified node
    hideSiblings: function (nodeEl, direction) {
        requireTree(this);
        const orgChart = this;
        const nodeElement = getElement(nodeEl);
        let chartElement;
        let nodeContainerElement;
        let siblingContainerElements = [];
        let animatedNodeElements = [];
        if (!nodeElement) {
            return;
        }
        chartElement = nodeElement.closest('.orgchart');
        nodeContainerElement = nodeElement.closest('.hierarchy');
        if (!nodeContainerElement) {
            return;
        }
        nodeContainerElement.classList.add('isSiblingsCollapsed');
        siblingContainerElements = nodeContainerElement.parentElement
            ? childrenOf(nodeContainerElement.parentElement).filter(function (childEl) {
                return childEl !== nodeContainerElement;
            })
            : [];
        if (siblingContainerElements.some(function (siblingContainerEl) {
            return siblingContainerEl.querySelector('.spinner');
        })) {
            if (chartElement) {
                setState(chartElement, 'inAjax', false);
            }
        }
        if (direction) {
            if (direction === 'left') {
                let currentPreviousSiblingElement = nodeContainerElement.previousElementSibling;
                nodeContainerElement.classList.add('left-sibs');
                siblingContainerElements.forEach(function (siblingContainerEl) {
                    if (siblingContainerEl.classList.contains('isSiblingsCollapsed')) {
                        siblingContainerEl.classList.remove('isSiblingsCollapsed', 'left-sibs');
                    }
                });
                while (currentPreviousSiblingElement) {
                    currentPreviousSiblingElement.classList.add('isCollapsedSibling', 'isChildrenCollapsed');
                    animatedNodeElements = animatedNodeElements.concat(findAll(currentPreviousSiblingElement, '.node').filter(function (visibleNodeEl, index) {
                        return this.isVisibleNode(index, visibleNodeEl);
                    }, this));
                    currentPreviousSiblingElement = currentPreviousSiblingElement.previousElementSibling;
                }
                animatedNodeElements.forEach(function (animatedNodeEl) {
                    animatedNodeEl.classList.add('sliding', 'slide-right');
                });
            }
            else {
                let currentNextSiblingElement = nodeContainerElement.nextElementSibling;
                nodeContainerElement.classList.add('right-sibs');
                siblingContainerElements.forEach(function (siblingContainerEl) {
                    if (siblingContainerEl.classList.contains('isSiblingsCollapsed')) {
                        siblingContainerEl.classList.remove('isSiblingsCollapsed', 'right-sibs');
                    }
                });
                while (currentNextSiblingElement) {
                    currentNextSiblingElement.classList.add('isCollapsedSibling', 'isChildrenCollapsed');
                    animatedNodeElements = animatedNodeElements.concat(findAll(currentNextSiblingElement, '.node').filter(function (visibleNodeEl, index) {
                        return this.isVisibleNode(index, visibleNodeEl);
                    }, this));
                    currentNextSiblingElement = currentNextSiblingElement.nextElementSibling;
                }
                animatedNodeElements.forEach(function (animatedNodeEl) {
                    animatedNodeEl.classList.add('sliding', 'slide-left');
                });
            }
        }
        else {
            siblingContainerElements.forEach(function (siblingContainerEl) {
                const siblingAnimatedNodeElements = findAll(siblingContainerEl, '.node').filter(function (visibleNodeEl, index) {
                    return this.isVisibleNode(index, visibleNodeEl);
                }, this);
                siblingContainerEl.classList.add('isCollapsedSibling', 'isChildrenCollapsed');
                animatedNodeElements = animatedNodeElements.concat(siblingAnimatedNodeElements);
                siblingAnimatedNodeElements.forEach(function (animatedNodeEl) {
                    animatedNodeEl.classList.add('sliding');
                    if (siblingContainerEl.compareDocumentPosition(nodeContainerElement) & Node.DOCUMENT_POSITION_FOLLOWING) {
                        animatedNodeEl.classList.add('slide-right');
                    }
                    else {
                        animatedNodeEl.classList.add('slide-left');
                    }
                });
            }, this);
        }
        const siblingNodeElements = this.getSiblings(nodeElement).filter(function (siblingNodeEl) {
            const isPrevious = !!(siblingNodeEl.compareDocumentPosition(nodeElement) & Node.DOCUMENT_POSITION_FOLLOWING);
            return siblingNodeEl.parentElement === nodeContainerElement
                && orgChart.getNodeState(siblingNodeEl).visible
                && (!direction || (direction === 'left' ? isPrevious : !isPrevious));
        });
        siblingNodeElements.forEach(function (siblingNodeEl) {
            const isPrevious = !!(siblingNodeEl.compareDocumentPosition(nodeElement) & Node.DOCUMENT_POSITION_FOLLOWING);
            siblingNodeEl.classList.add('sliding', isPrevious ? 'slide-right' : 'slide-left');
        });
        animatedNodeElements = animatedNodeElements.concat(siblingNodeElements);
        if (animatedNodeElements[0]) {
            waitForTransition(animatedNodeElements[0], function (event) {
                event.node = nodeElement;
                event.nodeContainer = nodeContainerElement;
                event.direction = direction;
                event.animatedNodes = animatedNodeElements;
                event.siblingNodes = siblingNodeElements;
                orgChart.hideSiblingsEnd(event);
            });
        }
    },
    //
    showSiblingsEnd: function (event) {
        const nativeEvent = event.originalEvent || event;
        const nodeElement = getElement(event.node || nativeEvent.node);
        const visibleNodeElements = event.visibleNodes || nativeEvent.visibleNodes;
        getElements(visibleNodeElements).forEach(function (visibleNodeEl) {
            if (visibleNodeEl.classList) {
                visibleNodeEl.classList.remove('sliding');
            }
        });
        this.refreshNodeControls(nodeElement);
    },
    //
    showRelatedParentEnd: function (event) {
        const nativeEvent = event.originalEvent || event;
        const animatedNodeElement = getElement(event.animatedNode || nativeEvent.animatedNode || nativeEvent.target);
        if (animatedNodeElement && animatedNodeElement.classList) {
            animatedNodeElement.classList.remove('sliding');
        }
    },
    // show the sibling nodes of the specified node
    showSiblings: function (nodeEl, direction) {
        requireTree(this);
        const orgChart = this;
        const nodeElement = getElement(nodeEl);
        let nodeContainerElement;
        let siblingElements = [];
        let parentNodesContainerElement;
        let upperLevelElement;
        let visibleNodeElements;
        if (!nodeElement) {
            return;
        }
        // firstly, show the sibling nodes
        nodeContainerElement = nodeElement.closest('.hierarchy');
        if (!nodeContainerElement) {
            return;
        }
        if (direction) {
            if (direction === 'left') {
                let currentPreviousSiblingElement = nodeContainerElement.previousElementSibling;
                while (currentPreviousSiblingElement) {
                    currentPreviousSiblingElement.classList.remove('hidden');
                    siblingElements.push(currentPreviousSiblingElement);
                    currentPreviousSiblingElement = currentPreviousSiblingElement.previousElementSibling;
                }
            }
            else {
                let currentNextSiblingElement = nodeContainerElement.nextElementSibling;
                while (currentNextSiblingElement) {
                    currentNextSiblingElement.classList.remove('hidden');
                    siblingElements.push(currentNextSiblingElement);
                    currentNextSiblingElement = currentNextSiblingElement.nextElementSibling;
                }
            }
        }
        else {
            siblingElements = nodeContainerElement.parentElement
                ? childrenOf(nodeContainerElement.parentElement).filter(function (childEl) {
                    return childEl !== nodeContainerElement;
                })
                : [];
            siblingElements.forEach(function (siblingEl) {
                siblingEl.classList.remove('hidden');
            });
        }
        // secondly, show the lines
        parentNodesContainerElement = nodeElement.closest('.nodes');
        upperLevelElement = parentNodesContainerElement ? parentNodesContainerElement.previousElementSibling : null;
        if (direction) {
            nodeContainerElement.classList.remove(direction + '-sibs');
            if (!Array.from(nodeContainerElement.classList).some(function (className) { return className.indexOf('-sibs') > -1; })) {
                nodeContainerElement.classList.remove('isSiblingsCollapsed');
            }
            siblingElements.forEach(function (siblingEl) {
                siblingEl.classList.remove('isCollapsedSibling', direction + '-sibs');
            });
        }
        else {
            nodeContainerElement.classList.remove('isSiblingsCollapsed');
            siblingElements.forEach(function (siblingEl) {
                siblingEl.classList.remove('isCollapsedSibling');
            });
        }
        // thirdly, show parent node if it is collapsed
        if (!this.getNodeState(nodeElement, 'parent').visible) {
            nodeContainerElement.classList.remove('isAncestorsCollapsed');
            if (isHtmlElement(upperLevelElement)) {
                upperLevelElement.classList.remove('hidden');
                this.repaint(upperLevelElement);
                upperLevelElement.classList.add('sliding');
                upperLevelElement.classList.remove('slide-down');
                waitForTransition(upperLevelElement, function (event) {
                    event.animatedNode = upperLevelElement;
                    orgChart.showRelatedParentEnd(event);
                });
            }
        }
        // lastly, show the sibling nodes with animation
        const siblingNodeElements = this.getSiblings(nodeElement).filter(function (siblingNodeEl) {
            const isPrevious = !!(siblingNodeEl.compareDocumentPosition(nodeElement) & Node.DOCUMENT_POSITION_FOLLOWING);
            return siblingNodeEl.parentElement === nodeContainerElement
                && (!direction || (direction === 'left' ? isPrevious : !isPrevious));
        });
        siblingNodeElements.forEach(function (siblingNodeEl) {
            siblingNodeEl.classList.remove('hidden');
        });
        visibleNodeElements = siblingElements.flatMap(function (siblingEl) {
            return findAll(siblingEl, '.node');
        }, this).filter(function (visibleNodeEl, index) {
            return this.isVisibleNode(index, visibleNodeEl);
        }, this).concat(siblingNodeElements);
        this.repaint(visibleNodeElements[0]);
        visibleNodeElements.forEach(function (visibleNodeEl) {
            visibleNodeEl.classList.add('sliding');
            visibleNodeEl.classList.remove('slide-left', 'slide-right');
        });
        if (visibleNodeElements[0]) {
            waitForTransition(visibleNodeElements[0], function (event) {
                event.node = nodeElement;
                event.visibleNodes = visibleNodeElements;
                orgChart.showSiblingsEnd(event);
            });
        }
    },
    // start up loading status for requesting new nodes
    startLoading: function (edgeEl) {
        const edgeElement = getElement(edgeEl);
        const chartElement = this.chart;
        let nodeElement;
        let spinnerElement;
        if (!edgeElement || !chartElement) {
            return false;
        }
        if (typeof getState(chartElement, 'inAjax') !== 'undefined' && getState(chartElement, 'inAjax') === true) {
            return false;
        }
        edgeElement.classList.add('hidden');
        nodeElement = edgeElement.parentElement;
        if (nodeElement) {
            setState(nodeElement, 'loadingEdge', edgeElement);
            nodeElement.insertAdjacentHTML('beforeend', `<i class="${this.options.icons.theme} ${this.options.icons.spinner} spinner"></i>`);
            spinnerElement = childrenOf(nodeElement).find(function (childEl) {
                return childEl.classList && childEl.classList.contains('spinner');
            }) || null;
            childrenOf(nodeElement).forEach(function (childEl) {
                if (childEl !== spinnerElement && 'style' in childEl) {
                    const style = childEl.style;
                    setState(childEl, 'loadingOriginalOpacity', style.opacity);
                    style.opacity = '0.2';
                }
            });
        }
        setState(chartElement, 'inAjax', true);
        findAll(getDocument(), '.oc-export-btn').filter(function (exportButtonEl) {
            return !getState(exportButtonEl, 'orgChart') || getState(exportButtonEl, 'orgChart') === this;
        }, this).forEach(function (exportButtonEl) {
            exportButtonEl.disabled = true;
        });
        return true;
    },
    // terminate loading status for requesting new nodes
    endLoading: function (edgeEl) {
        const edgeElement = getElement(edgeEl);
        let nodeElement;
        const chartElement = this.chart;
        if (!edgeElement || !chartElement) {
            return;
        }
        nodeElement = edgeElement.parentElement;
        edgeElement.classList.remove('hidden');
        if (nodeElement) {
            findAll(nodeElement, '.spinner').forEach(function (spinnerEl) {
                spinnerEl.remove();
            });
            childrenOf(nodeElement).forEach(function (childEl) {
                if (!('style' in childEl))
                    return;
                const style = childEl.style;
                style.opacity = getState(childEl, 'loadingOriginalOpacity') || '';
                if (!style.cssText) {
                    childEl.removeAttribute('style');
                }
            });
            setState(nodeElement, 'loadingEdge', null);
            if (this.isInAction(nodeElement)) {
                this.nodeEnterLeaveHandler({ type: 'mouseenter', node: nodeElement });
            }
            else {
                this.removeNodeControls(nodeElement);
            }
        }
        setState(chartElement, 'inAjax', false);
        findAll(getDocument(), '.oc-export-btn').filter(function (exportButtonEl) {
            return !getState(exportButtonEl, 'orgChart') || getState(exportButtonEl, 'orgChart') === this;
        }, this).forEach(function (exportButtonEl) {
            exportButtonEl.disabled = false;
        });
    },
    // whether the cursor is hovering over the node
    isInAction: function (nodeEl) {
        const nodeElement = getElement(nodeEl);
        return !!nodeElement && nodeElement.classList.contains('controls-active');
    },
    renderNodeControls: function (nodeEl) {
        const nodeElement = getElement(nodeEl);
        if (!nodeElement || !this.isInAction(nodeElement) || getState(nodeElement, 'loadingEdge')
            || getState(nodeElement, 'updatingControls')) {
            return;
        }
        const data = getState(nodeElement, 'sourceData') || {};
        const opts = this.options;
        const icons = opts.icons;
        const hasChildren = this.getNodeState(nodeElement, 'children').exist;
        const isVertical = data.vertical || (opts.verticalLevel && data.level >= opts.verticalLevel)
            || !!nodeElement.closest('.nodes.vertical');
        const controls = [];
        if (isVertical) {
            if (hasChildren) {
                controls.push(`<i class="toggleBtn ${icons.theme}"></i>`);
            }
        }
        else if (data.hybrid) {
            if (hasChildren) {
                controls.push(`<i class="edge verticalEdge bottomEdge ${icons.theme}"></i>`);
            }
        }
        else if (usesCompactLayout(data, opts, data.level)) {
            if (hasChildren) {
                const isLoose = nodeElement.classList.contains('looseMode');
                controls.push(`<i class="${icons.theme} ${icons.backToCompact} backToCompactSymbol${isLoose ? '' : ' hidden'}"></i>`);
                controls.push(`<i class="${icons.theme} ${icons.backToLoose} backToLooseSymbol${isLoose ? ' hidden' : ''}"></i>`);
            }
        }
        else if (!data.associatedCompact) {
            if (this.getNodeState(nodeElement, 'parent').exist) {
                controls.push(`<i class="edge verticalEdge topEdge ${icons.theme}"></i>`);
            }
            if (this.getNodeState(nodeElement, 'siblings').exist) {
                controls.push(`<i class="edge horizontalEdge rightEdge ${icons.theme}"></i>`);
                controls.push(`<i class="edge horizontalEdge leftEdge ${icons.theme}"></i>`);
            }
            if (this.getNodeState(getChildControlNode(nodeElement), 'children').exist) {
                controls.push(`<i class="edge verticalEdge bottomEdge ${icons.theme}"></i>`);
            }
        }
        const controlClasses = ['topEdge', 'bottomEdge', 'leftEdge', 'rightEdge', 'toggleBtn', 'backToCompactSymbol', 'backToLooseSymbol'];
        const newControls = createNodesFromHtml(controls.join('')).filter((node) => isHtmlElement(node));
        const desiredClasses = newControls.map(function (control) {
            return controlClasses.find(function (className) { return control.classList.contains(className); });
        });
        setState(nodeElement, 'updatingControls', true);
        try {
            childrenOf(nodeElement).filter(function (child) {
                return controlClasses.some(function (className) { return child.classList.contains(className); })
                    && !desiredClasses.some(function (className) { return className !== undefined && child.classList.contains(className); });
            }).forEach(function (control) { control.remove(); });
            newControls.forEach(function (control, index) {
                const existingControl = nodeElement.querySelector(':scope > .' + desiredClasses[index]);
                const label = desiredClasses[index] === 'topEdge' ? 'Toggle parent nodes'
                    : desiredClasses[index] === 'leftEdge' || desiredClasses[index] === 'rightEdge' ? 'Toggle sibling nodes'
                        : desiredClasses[index] === 'backToCompactSymbol' ? 'Use compact layout'
                            : desiredClasses[index] === 'backToLooseSymbol' ? 'Expand compact layout' : 'Toggle child nodes';
                if (existingControl) {
                    existingControl.className = control.className;
                }
                else {
                    control.tabIndex = 0;
                    control.setAttribute('role', 'button');
                    control.setAttribute('aria-label', label);
                    control.title = label;
                    nodeElement.insertBefore(control, nodeElement.querySelector(':scope > .node'));
                }
            });
        }
        finally {
            setState(nodeElement, 'updatingControls', false);
        }
    },
    removeNodeControls: function (nodeEl) {
        const nodeElement = getElement(nodeEl);
        if (!nodeElement || getState(nodeElement, 'updatingControls')) {
            return;
        }
        setState(nodeElement, 'updatingControls', true);
        try {
            childrenOf(nodeElement).filter(function (child) {
                return child.matches('.edge, .toggleBtn, .backToCompactSymbol, .backToLooseSymbol')
                    && child !== getState(nodeElement, 'loadingEdge');
            }).forEach(function (control) { control.remove(); });
        }
        finally {
            setState(nodeElement, 'updatingControls', false);
        }
    },
    refreshNodeControls: function (nodeEl) {
        const nodeElement = getElement(nodeEl);
        const familyElement = nodeElement ? nodeElement.parentElement : null;
        const relatedNodes = familyElement && familyElement.classList.contains('couple')
            ? childrenOf(familyElement).filter(isHtmlElement).filter(function (element) { return element.classList.contains('node'); })
            : nodeElement ? [nodeElement] : [];
        relatedNodes.forEach(function (relatedNode) {
            const titleElement = relatedNode.querySelector(':scope > .title');
            const symbol = titleElement ? titleElement.querySelector('.parentNodeSymbol') : null;
            const hasChildren = this.getNodeState(getChildControlNode(relatedNode), 'children').exist;
            if (titleElement && hasChildren && !symbol) {
                titleElement.insertAdjacentHTML('afterbegin', `<i class="${this.options.icons.theme} ${this.options.icons.parentNode} parentNodeSymbol"></i>`);
            }
            else if (!hasChildren && symbol) {
                symbol.remove();
            }
        }, this);
        if (this.chart) {
            findAll(this.chart, '.node.controls-active').forEach(function (activeNode) {
                this.nodeEnterLeaveHandler({ type: 'mouseenter', node: activeNode });
            }, this);
        }
    },
    //
    switchVerticalArrow: function (arrowEl) {
        const arrowElement = getElement(arrowEl);
        if (!arrowElement || !arrowElement.classList) {
            return;
        }
        arrowElement.classList.toggle(this.options.icons.expandToUp);
        arrowElement.classList.toggle(this.options.icons.collapseToDown);
    },
    //
    switchHorizontalArrow: function (nodeEl) {
        const nodeElement = getElement(nodeEl);
        const opts = this.options;
        let hierarchyElement;
        let siblingsContainerElement;
        let leftEdgeElement;
        let rightEdgeElement;
        let previousSiblingElement;
        let nextSiblingElement;
        if (!nodeElement) {
            return;
        }
        hierarchyElement = nodeElement.closest('.hierarchy');
        siblingsContainerElement = nodeElement.closest('.nodes');
        leftEdgeElement = childrenOf(nodeElement).find(function (childEl) {
            return childEl.classList && childEl.classList.contains('leftEdge');
        }) || null;
        rightEdgeElement = childrenOf(nodeElement).find(function (childEl) {
            return childEl.classList && childEl.classList.contains('rightEdge');
        }) || null;
        if (opts.toggleSiblingsResp && (typeof opts.ajaxURL === 'undefined' || (siblingsContainerElement && getState(siblingsContainerElement, 'siblingsLoaded')))) {
            previousSiblingElement = hierarchyElement ? hierarchyElement.previousElementSibling : null;
            if (previousSiblingElement && leftEdgeElement) {
                leftEdgeElement.setAttribute('aria-expanded', String(!previousSiblingElement.classList.contains('hidden')));
                leftEdgeElement.classList.toggle(opts.icons.collapseToLeft, previousSiblingElement.classList.contains('hidden'));
                leftEdgeElement.classList.toggle(opts.icons.expandToRight, !previousSiblingElement.classList.contains('hidden'));
            }
            nextSiblingElement = hierarchyElement ? hierarchyElement.nextElementSibling : null;
            if (nextSiblingElement && rightEdgeElement) {
                rightEdgeElement.setAttribute('aria-expanded', String(!nextSiblingElement.classList.contains('hidden')));
                rightEdgeElement.classList.toggle(opts.icons.expandToRight, nextSiblingElement.classList.contains('hidden'));
                rightEdgeElement.classList.toggle(opts.icons.collapseToLeft, !nextSiblingElement.classList.contains('hidden'));
            }
        }
        else {
            const sibsVisible = this.getNodeState(nodeElement, 'siblings').visible;
            if (leftEdgeElement) {
                leftEdgeElement.setAttribute('aria-expanded', String(sibsVisible));
                leftEdgeElement.classList.toggle(opts.icons.expandToRight, sibsVisible);
                leftEdgeElement.classList.toggle(opts.icons.collapseToLeft, !sibsVisible);
            }
            if (rightEdgeElement) {
                rightEdgeElement.setAttribute('aria-expanded', String(sibsVisible));
                rightEdgeElement.classList.toggle(opts.icons.collapseToLeft, sibsVisible);
                rightEdgeElement.classList.toggle(opts.icons.expandToRight, !sibsVisible);
            }
        }
    },
    //
    repaint: function (node) {
        return node?.offsetWidth;
    },
    bindNodeEvents: function (chartElement) {
        const controlSelector = '.edge, .toggleBtn, .backToCompactSymbol, .backToLooseSymbol';
        const hoveredNodes = new WeakSet();
        let keyboardNode = null;
        const route = function (event) {
            const target = event.target;
            if (!isElementNode(target))
                return;
            const node = target.closest('.node');
            if (!node || node.closest('.orgchart') !== chartElement) {
                return;
            }
            const control = target.closest(controlSelector);
            const routed = { node: node, compactNode: node, edge: control, toggleButton: control, originalEvent: event };
            if (event.type === 'transitionend' || event.type === 'transitioncancel') {
                if (target === node && event.propertyName && ['transform', 'opacity'].includes(event.propertyName)) {
                    this.scheduleMinimapUpdate(true);
                }
            }
            else if (['mouseenter', 'mouseleave'].includes(event.type)) {
                if (isNode(event.relatedTarget)
                    && node.contains(event.relatedTarget)) {
                    return;
                }
                if (event.type === 'mouseenter') {
                    hoveredNodes.add(node);
                }
                else {
                    hoveredNodes.delete(node);
                    if (keyboardNode === node)
                        return;
                }
                this.nodeEnterLeaveHandler(routed);
            }
            else if (event.type === 'focusin') {
                keyboardNode = node;
                this.nodeEnterLeaveHandler(routed);
            }
            else if (event.type === 'focusout') {
                if (isElementNode(event.relatedTarget) && event.relatedTarget.closest('.node') === node)
                    return;
                if (keyboardNode === node)
                    keyboardNode = null;
                if (!hoveredNodes.has(node))
                    this.nodeEnterLeaveHandler(routed);
            }
            else if (event.type === 'keydown') {
                if (keyboardNode !== node && ['Tab', 'Enter', ' '].includes(event.key || '')) {
                    keyboardNode = node;
                    this.nodeEnterLeaveHandler(routed);
                }
                if (control && control.parentElement === node && (event.key === 'Enter' || event.key === ' ')) {
                    event.preventDefault();
                    control.click();
                    if (control.matches('.backToCompactSymbol.hidden, .backToLooseSymbol.hidden')) {
                        node.querySelector(':scope > .backToCompactSymbol:not(.hidden), :scope > .backToLooseSymbol:not(.hidden)')?.focus();
                    }
                }
            }
            else {
                if (event.detail && keyboardNode === node)
                    keyboardNode = null;
                this.nodeClickHandler(routed);
                if (!control || control.parentElement !== node) {
                    return;
                }
                const handler = control.classList.contains('topEdge') ? this.topEdgeClickHandler
                    : control.classList.contains('bottomEdge') ? this.bottomEdgeClickHandler
                        : control.classList.contains('horizontalEdge') ? this.hEdgeClickHandler
                            : control.classList.contains('toggleBtn') ? this.toggleVNodes
                                : control.classList.contains('backToCompactSymbol') ? this.backToCompactHandler : this.backToLooseHandler;
                handler.call(this, routed);
            }
        }.bind(this);
        ['mouseenter', 'mouseleave', 'focusin', 'focusout', 'click', 'keydown', 'transitionend', 'transitioncancel'].forEach(type => {
            chartElement.addEventListener(type, route, { capture: true, signal: this.listeners.signal });
        });
    },
    // determines how to show arrow buttons
    nodeEnterLeaveHandler: function (event) {
        const nativeEvent = event.originalEvent || event;
        const eventType = nativeEvent.type;
        const nodeElement = event.node || getElement(nativeEvent.currentTarget);
        if (!nodeElement)
            return;
        if (!nodeElement || getState(nodeElement, 'updatingControls')) {
            return;
        }
        if (eventType === 'mouseleave' || eventType === 'focusout') {
            nodeElement.classList.remove('controls-active');
            this.removeNodeControls(nodeElement);
            return;
        }
        nodeElement.classList.add('controls-active');
        this.renderNodeControls(nodeElement);
        const toggle = nodeElement.querySelector(':scope > .toggleBtn');
        const topEdge = nodeElement.querySelector(':scope > .topEdge');
        const bottomEdge = nodeElement.querySelector(':scope > .bottomEdge');
        if (toggle) {
            const expanded = this.getNodeState(nodeElement, 'children').visible;
            toggle.setAttribute('aria-expanded', String(expanded));
            toggle.classList.toggle(this.options.icons.collapsed, !expanded);
            toggle.classList.toggle(this.options.icons.expanded, expanded);
        }
        if (topEdge) {
            const expanded = this.getNodeState(nodeElement, 'parent').visible;
            topEdge.setAttribute('aria-expanded', String(expanded));
            topEdge.classList.toggle(this.options.icons.expandToUp, !expanded);
            topEdge.classList.toggle(this.options.icons.collapseToDown, expanded);
        }
        if (bottomEdge) {
            const expanded = this.getNodeState(getChildControlNode(nodeElement), 'children').visible;
            bottomEdge.setAttribute('aria-expanded', String(expanded));
            bottomEdge.classList.toggle(this.options.icons.collapseToDown, !expanded);
            bottomEdge.classList.toggle(this.options.icons.expandToUp, expanded);
        }
        if (nodeElement.querySelector(':scope > .horizontalEdge')) {
            this.switchHorizontalArrow(nodeElement);
        }
    },
    //
    nodeClickHandler: function (event) {
        const chartElement = this.chart;
        const nativeEvent = event.originalEvent || event;
        const nodeElement = event.node || getElement(nativeEvent.currentTarget);
        if (!nodeElement)
            return;
        if (!chartElement || !nodeElement || !nodeElement.classList) {
            return;
        }
        if (isElementNode(nativeEvent.target) && nativeEvent.target.closest('.node') !== nodeElement) {
            return;
        }
        findAll(chartElement, '.focused').forEach(function (focusedEl) {
            focusedEl.classList.remove('focused');
        });
        nodeElement.classList.add('focused');
        if (!this.isInAction(nodeElement)) {
            nodeElement.focus({ preventScroll: true });
        }
    },
    HideFirstParentEnd: function (event) {
        const nativeEvent = event.originalEvent || event;
        const previousEdge = getElement(event.topEdge || nativeEvent.topEdge);
        const nodeElement = getElement(event.node || nativeEvent.node) || (previousEdge ? previousEdge.parentElement : null);
        const topEdgeElement = nodeElement ? nodeElement.querySelector(':scope > .topEdge') : null;
        if (this.isInAction(nodeElement)) {
            this.refreshNodeControls(nodeElement);
        }
    },
    // actions on clinking top edge of a node
    topEdgeClickHandler: function (event) {
        const orgChart = this;
        const nativeEvent = event.originalEvent || event;
        const nodeElement = event.node || getElement(nativeEvent.currentTarget);
        if (!nodeElement)
            return;
        const topEdgeElement = getElement(event.edge || nativeEvent.target);
        const parentEl = this.getParent(nodeElement);
        const parentState = this.getNodeState(nodeElement, 'parent');
        let parentSliding;
        let parentHiding;
        if (parentState.exist) {
            parentSliding = !!(parentEl && parentEl.classList && parentEl.classList.contains('sliding'));
            parentHiding = !!(parentEl && parentEl.classList && parentEl.classList.contains('slide-down'));
            if (parentSliding) {
                return;
            }
            // hide the ancestor nodes and sibling nodes of the specified node
            if (parentState.visible && !parentHiding) {
                this.hideParent(nodeElement);
                if (parentEl) {
                    waitForTransition(parentEl, function (transitionEvent) {
                        transitionEvent.node = nodeElement;
                        orgChart.HideFirstParentEnd(transitionEvent);
                    });
                }
                this.triggerHideEvent(nodeElement, 'parent');
            }
            else { // show the ancestors and siblings
                this.showParent(nodeElement);
                this.triggerShowEvent(nodeElement, 'parent');
            }
        }
    },
    // actions on clinking bottom edge of a node
    bottomEdgeClickHandler: function (event) {
        const nativeEvent = event.originalEvent || event;
        const nodeElement = event.node || getElement(nativeEvent.currentTarget);
        if (!nodeElement)
            return;
        const childControlNode = getChildControlNode(nodeElement);
        const childrenState = this.getNodeState(childControlNode, 'children');
        let childNodesContainerElement;
        let childNodeElements;
        if (childrenState.exist) {
            childNodesContainerElement = getChildNodesContainer(childControlNode);
            childNodeElements = childNodesContainerElement ? this.getChildren(childControlNode) : [];
            if (childNodeElements.some(function (childNodeEl) { return childNodeEl.classList.contains('sliding'); })) {
                return;
            }
            // hide the descendant nodes of the specified node
            if (childrenState.visible) {
                this.hideChildren(childControlNode);
                this.triggerHideEvent(nodeElement, 'children');
            }
            else { // show the descendants
                this.showChildren(childControlNode);
                this.triggerShowEvent(nodeElement, 'children');
            }
        }
    },
    // actions on clicking horizontal edges
    hEdgeClickHandler: function (event) {
        const nativeEvent = event.originalEvent || event;
        const nodeElement = event.node || getElement(nativeEvent.currentTarget);
        if (!nodeElement)
            return;
        const edgeElement = getElement(event.edge || nativeEvent.target);
        const opts = this.options;
        const siblingsState = this.getNodeState(nodeElement, 'siblings');
        let hierarchyElement;
        let siblingElements;
        let previousSiblingElement;
        let nextSiblingElement;
        if (siblingsState.exist) {
            hierarchyElement = nodeElement.closest('.hierarchy');
            siblingElements = hierarchyElement && hierarchyElement.parentElement
                ? childrenOf(hierarchyElement.parentElement).filter(function (childEl) {
                    return childEl !== hierarchyElement;
                })
                : [];
            if (this.getSiblings(nodeElement).some(function (siblingEl) {
                return siblingEl.classList.contains('sliding');
            }) || siblingElements.some(function (siblingEl) {
                return siblingEl.querySelector('.sliding');
            })) {
                return;
            }
            if (opts.toggleSiblingsResp) {
                previousSiblingElement = hierarchyElement ? hierarchyElement.previousElementSibling : null;
                nextSiblingElement = hierarchyElement ? hierarchyElement.nextElementSibling : null;
                if (edgeElement && edgeElement.classList && edgeElement.classList.contains('leftEdge')) {
                    if (previousSiblingElement && previousSiblingElement.classList.contains('hidden')) {
                        this.showSiblings(nodeElement, 'left');
                        this.triggerShowEvent(nodeElement, 'siblings');
                    }
                    else {
                        this.hideSiblings(nodeElement, 'left');
                        this.triggerHideEvent(nodeElement, 'siblings');
                    }
                }
                else {
                    if (nextSiblingElement && nextSiblingElement.classList.contains('hidden')) {
                        this.showSiblings(nodeElement, 'right');
                        this.triggerShowEvent(nodeElement, 'siblings');
                    }
                    else {
                        this.hideSiblings(nodeElement, 'right');
                        this.triggerHideEvent(nodeElement, 'siblings');
                    }
                }
            }
            else {
                if (siblingsState.visible) {
                    this.hideSiblings(nodeElement);
                    this.triggerHideEvent(nodeElement, 'siblings');
                }
                else {
                    this.showSiblings(nodeElement);
                    this.triggerShowEvent(nodeElement, 'siblings');
                }
            }
        }
    },
    // show the compact node's children in the compact mode
    backToCompactHandler: function (event) {
        const nativeEvent = event.originalEvent || event;
        const compactNodeEl = event.compactNode || getElement(nativeEvent.currentTarget);
        let nestedLooseModeElements;
        let backToCompactSymbolElement;
        let backToLooseSymbolElement;
        if (!compactNodeEl) {
            return;
        }
        compactNodeEl.classList.remove('looseMode');
        const familyContainer = getChildNodesContainer(compactNodeEl);
        if (familyContainer && familyContainer.classList.contains('compact-family')) {
            familyContainer.classList.add('hidden');
        }
        nestedLooseModeElements = findAll(compactNodeEl, '.looseMode').concat(familyContainer ? findAll(familyContainer, '.looseMode') : []);
        nestedLooseModeElements.forEach(function (nestedLooseModeEl) {
            const nestedBackToCompactSymbolElement = childrenOf(nestedLooseModeEl).find(function (childEl) {
                return childEl.classList && childEl.classList.contains('backToCompactSymbol');
            }) || null;
            const nestedBackToLooseSymbolElement = childrenOf(nestedLooseModeEl).find(function (childEl) {
                return childEl.classList && childEl.classList.contains('backToLooseSymbol');
            }) || null;
            nestedLooseModeEl.classList.remove('looseMode');
            const nestedContainer = getChildNodesContainer(nestedLooseModeEl);
            if (nestedContainer && nestedContainer.classList.contains('compact-family')) {
                nestedContainer.classList.add('hidden');
            }
            if (nestedBackToCompactSymbolElement) {
                nestedBackToCompactSymbolElement.classList.add('hidden');
            }
            if (nestedBackToLooseSymbolElement) {
                nestedBackToLooseSymbolElement.classList.remove('hidden');
            }
        });
        backToCompactSymbolElement = childrenOf(compactNodeEl).find(function (childEl) {
            return childEl.classList && childEl.classList.contains('backToCompactSymbol');
        }) || null;
        backToLooseSymbolElement = childrenOf(compactNodeEl).find(function (childEl) {
            return childEl.classList && childEl.classList.contains('backToLooseSymbol');
        }) || null;
        if (backToCompactSymbolElement) {
            backToCompactSymbolElement.classList.add('hidden');
        }
        if (backToLooseSymbolElement) {
            backToLooseSymbolElement.classList.remove('hidden');
        }
    },
    // show the compact node's children in the loose mode
    backToLooseHandler: function (event) {
        const nativeEvent = event.originalEvent || event;
        const compactNodeEl = event.compactNode || getElement(nativeEvent.currentTarget);
        let backToLooseSymbolElement;
        let backToCompactSymbolElement;
        if (!compactNodeEl) {
            return;
        }
        compactNodeEl.classList.add('looseMode');
        const familyContainer = getChildNodesContainer(compactNodeEl);
        if (familyContainer && familyContainer.classList.contains('compact-family')) {
            familyContainer.classList.remove('hidden');
        }
        this.getChildren(compactNodeEl).forEach(function (childElement) {
            childElement.classList.remove('slide-up');
        });
        backToLooseSymbolElement = childrenOf(compactNodeEl).find(function (childEl) {
            return childEl.classList && childEl.classList.contains('backToLooseSymbol');
        }) || null;
        backToCompactSymbolElement = childrenOf(compactNodeEl).find(function (childEl) {
            return childEl.classList && childEl.classList.contains('backToCompactSymbol');
        }) || null;
        if (backToLooseSymbolElement) {
            backToLooseSymbolElement.classList.add('hidden');
        }
        if (backToCompactSymbolElement) {
            backToCompactSymbolElement.classList.remove('hidden');
        }
    },
    //
    expandVNodesEnd: function (event) {
        const nativeEvent = event.originalEvent || event;
        const verticalNodeElements = event.vNodes || nativeEvent.vNodes;
        getElements(verticalNodeElements).forEach(function (verticalNodeEl) {
            if (verticalNodeEl.classList) {
                verticalNodeEl.classList.remove('sliding');
            }
        });
        this.refreshNodeControls(event.node || nativeEvent.node);
    },
    //
    collapseVNodesEnd: function (event) {
        const nativeEvent = event.originalEvent || event;
        const verticalNodeElements = event.vNodes || nativeEvent.vNodes;
        getElements(verticalNodeElements).forEach(function (verticalNodeEl) {
            const verticalNodesWrapperElement = verticalNodeEl && typeof verticalNodeEl.closest === 'function'
                ? verticalNodeEl.closest('ul')
                : null;
            if (verticalNodeEl.classList) {
                verticalNodeEl.classList.remove('sliding');
            }
            if (verticalNodesWrapperElement && verticalNodesWrapperElement.classList) {
                verticalNodesWrapperElement.classList.add('hidden');
            }
        });
        this.refreshNodeControls(event.node || nativeEvent.node);
    },
    // event handler for toggle buttons in Hybrid(horizontal + vertical) OrgChart
    toggleVNodes: function (event) {
        const orgChart = this;
        const nativeEvent = event.originalEvent || event;
        const toggleBtnEl = event.toggleButton || getElement(nativeEvent.target);
        const descendantWrapperElement = toggleBtnEl && toggleBtnEl.parentElement ? toggleBtnEl.parentElement.nextElementSibling : null;
        let descendantNodeElements;
        let childNodeElements;
        if (!toggleBtnEl || !descendantWrapperElement) {
            return;
        }
        descendantNodeElements = findAll(descendantWrapperElement, '.node');
        childNodeElements = childrenOf(descendantWrapperElement).map(function (childEl) {
            return childEl.querySelector('.node');
        }).filter(node => node !== null);
        if (childNodeElements.some(function (childNodeEl) { return childNodeEl.classList.contains('sliding'); })) {
            return;
        }
        toggleBtnEl.classList.toggle(this.options.icons.collapsed);
        toggleBtnEl.classList.toggle(this.options.icons.expanded);
        if (descendantWrapperElement.classList.contains('hidden')) {
            descendantWrapperElement.classList.remove('hidden');
            childNodeElements.forEach(child => child.classList.add('slide-up'));
            this.repaint(childNodeElements[0]);
            childNodeElements.forEach(function (childNodeEl) {
                childNodeEl.classList.add('sliding');
                childNodeEl.classList.remove('slide-up');
            });
            if (childNodeElements[0]) {
                waitForTransition(childNodeElements[0], function (transitionEvent) {
                    transitionEvent.node = toggleBtnEl.parentElement;
                    transitionEvent.vNodes = childNodeElements;
                    orgChart.expandVNodesEnd(transitionEvent);
                });
            }
        }
        else {
            descendantNodeElements.forEach(function (descendantNodeEl) {
                descendantNodeEl.classList.add('sliding', 'slide-up');
            });
            if (descendantNodeElements[0]) {
                waitForTransition(descendantNodeElements[0], function (transitionEvent) {
                    transitionEvent.node = toggleBtnEl.parentElement;
                    transitionEvent.vNodes = descendantNodeElements;
                    orgChart.collapseVNodesEnd(transitionEvent);
                });
            }
            descendantNodeElements.forEach(function (descendantNodeEl) {
                findAll(descendantNodeEl, '.toggleBtn').forEach(function (nestedToggleBtnEl) {
                    nestedToggleBtnEl.classList.remove(this.options.icons.collapsed, this.options.icons.expanded);
                }, this);
            }, this);
        }
    },
    //
};
function siblingUnit(node) {
    const parent = node.parentElement;
    return parent?.matches('.node') ? node : parent?.matches('.hierarchy:not(.spouse)') ? parent : null;
}
function sortablePair(source, target) {
    const unit = siblingUnit(source);
    return source !== target && !!unit && unit.parentElement === siblingUnit(target)?.parentElement;
}
function sortAxis(chart, target) {
    const verticalList = !!target.closest('.nodes.vertical');
    const dir = chart.options.direction;
    const rotated = dir === 'l2r' || dir === 'r2l';
    return { verticalList, screenY: verticalList !== rotated, reverse: dir === 'b2t' || (dir === 'r2l' && verticalList) };
}
function dropIntent(chart, target, point) {
    const source = getState(chart.chart, 'dragged');
    if (!target.classList.contains('allowedDrop') || target.closest('.orgchart') !== chart.chart)
        return null;
    const inside = chart.options.draggable ? { marker: 'inside' } : null;
    if (!source)
        return null;
    const { verticalList, screenY, reverse } = sortAxis(chart, target);
    const r = target.getBoundingClientRect();
    const coord = screenY ? point.clientY : point.clientX;
    const size = screenY ? r.height : r.width;
    if (coord === undefined || !size)
        return inside;
    const fraction = (coord - (screenY ? r.top : r.left)) / size;
    if (inside && fraction > 0.25 && fraction < 0.75)
        return inside;
    if (!sortablePair(source, target))
        return null;
    const before = (fraction < 0.5) !== reverse;
    return { position: before ? 'before' : 'after',
        marker: verticalList ? (before ? 'top' : 'bottom') : (before ? 'left' : 'right') };
}
function markDrop(chart, target, marker) {
    const previous = getState(chart.chart, 'dropMarker');
    if (previous !== target || !marker)
        previous?.removeAttribute('data-oc-drop');
    if (target && marker)
        target.setAttribute('data-oc-drop', marker);
    setState(chart.chart, 'dropMarker', marker ? target : null);
}
// A gap belongs to adjacent siblings only, not to an arbitrary node at the same depth.
function gapTarget(chart, element, point) {
    const source = getState(chart.chart, 'dragged');
    const layer = source && siblingUnit(source)?.parentElement;
    if (!source || !layer || (element !== layer && element.parentElement !== layer))
        return null;
    const { screenY } = sortAxis(chart, source);
    const along = screenY ? point.clientY : point.clientX;
    const across = screenY ? point.clientX : point.clientY;
    let prev = null, next = null;
    let left = Infinity, right = Infinity;
    for (const peer of [source, ...chart.getSiblings(source)]) {
        const r = peer.getBoundingClientRect();
        if (!r.width || !r.height || across < (screenY ? r.left : r.top) || across > (screenY ? r.right : r.bottom))
            continue;
        const a = along - (screenY ? r.bottom : r.right);
        const b = (screenY ? r.top : r.left) - along;
        if (a < 0 && b < 0)
            return null;
        if (a >= 0 && a < left) {
            prev = peer;
            left = a;
        }
        if (b >= 0 && b < right) {
            next = peer;
            right = b;
        }
    }
    if (!prev || !next)
        return null;
    return prev === source || (next !== source && right < left) ? next : prev;
}
const dragDropMethods = {
    createGhostNode: function (event) {
        const nativeEvent = nativeOf(event);
        const sourceNodeEl = event.sourceNode || getElement(nativeEvent.target);
        const chartElement = sourceNodeEl && typeof sourceNodeEl.closest === 'function'
            ? sourceNodeEl.closest('.orgchart')
            : null;
        const opts = this.options;
        const origEvent = nativeEvent;
        const isFirefox = /firefox/.test(getWindow().navigator.userAgent.toLowerCase());
        let sourceRect;
        let isVerticalChartDirection;
        let scaleFactor;
        let ghostNodeEl, nodeCoverEl;
        if (!sourceNodeEl || !chartElement || !origEvent.dataTransfer) {
            return;
        }
        if (!getDocument().querySelector('.ghost-node')) {
            ghostNodeEl = getDocument().createElementNS("http://www.w3.org/2000/svg", "svg");
            if (!ghostNodeEl.classList)
                return;
            ghostNodeEl.classList.add('ghost-node');
            nodeCoverEl = getDocument().createElementNS('http://www.w3.org/2000/svg', 'rect');
            ghostNodeEl.appendChild(nodeCoverEl);
            chartElement.appendChild(ghostNodeEl);
        }
        else {
            ghostNodeEl = chartElement.querySelector('.ghost-node');
            nodeCoverEl = ghostNodeEl ? ghostNodeEl.firstElementChild : null;
        }
        if (!ghostNodeEl || !nodeCoverEl) {
            return;
        }
        sourceRect = sourceNodeEl.getBoundingClientRect();
        isVerticalChartDirection = opts.direction === 't2b' || opts.direction === 'b2t';
        scaleFactor = getChartTransform(chartElement).scale;
        ghostNodeEl.setAttribute('width', String(isVerticalChartDirection ? sourceRect.width : sourceRect.height));
        ghostNodeEl.setAttribute('height', String(isVerticalChartDirection ? sourceRect.height : sourceRect.width));
        nodeCoverEl.setAttribute('x', String(5 * scaleFactor));
        nodeCoverEl.setAttribute('y', String(5 * scaleFactor));
        nodeCoverEl.setAttribute('width', String(120 * scaleFactor));
        nodeCoverEl.setAttribute('height', String(40 * scaleFactor));
        nodeCoverEl.setAttribute('rx', String(4 * scaleFactor));
        nodeCoverEl.setAttribute('ry', String(4 * scaleFactor));
        nodeCoverEl.setAttribute('stroke-width', String(1 * scaleFactor));
        let xOffset = origEvent.offsetX * scaleFactor;
        let yOffset = origEvent.offsetY * scaleFactor;
        if (opts.direction === 'l2r') {
            xOffset = origEvent.offsetY * scaleFactor;
            yOffset = origEvent.offsetX * scaleFactor;
        }
        else if (opts.direction === 'r2l') {
            xOffset = sourceRect.width - origEvent.offsetY * scaleFactor;
            yOffset = origEvent.offsetX * scaleFactor;
        }
        else if (opts.direction === 'b2t') {
            xOffset = sourceRect.width - origEvent.offsetX * scaleFactor;
            yOffset = sourceRect.height - origEvent.offsetY * scaleFactor;
        }
        if (isFirefox) { // hack for old version of Firefox(< 48.0)
            nodeCoverEl.setAttribute('fill', 'rgb(255, 255, 255)');
            nodeCoverEl.setAttribute('stroke', 'rgb(191, 0, 0)');
            const ghostNodeImageEl = getDocument().createElement('img');
            ghostNodeImageEl.src = 'data:image/svg+xml;utf8,' + (new XMLSerializer()).serializeToString(ghostNodeEl);
            origEvent.dataTransfer.setDragImage(ghostNodeImageEl, xOffset, yOffset);
        }
        else {
            // IE/Edge do not support this, so only use it if we can
            if (origEvent.dataTransfer.setDragImage)
                origEvent.dataTransfer.setDragImage(ghostNodeEl, xOffset, yOffset);
        }
    },
    // get the level amount of a hierachy
    getUpperLevel: function (nodeEl) {
        const nodeElement = getElement(nodeEl);
        let currentElement;
        let levelCount = 0;
        if (!nodeElement || !nodeElement.matches('.node')) {
            return 0;
        }
        currentElement = nodeElement;
        while (currentElement) {
            levelCount += 1;
            currentElement = this.getParent(currentElement);
        }
        return levelCount;
    },
    // get the level amount of a hierachy
    getLowerLevel: function (nodeEl) {
        const nodeElement = getElement(nodeEl);
        let levelCount = 1;
        let currentLevelNodes;
        if (!nodeElement || !nodeElement.matches('.node')) {
            return 0;
        }
        currentLevelNodes = this.getChildren(nodeElement);
        while (currentLevelNodes.length) {
            const nextLevelNodes = [];
            levelCount += 1;
            currentLevelNodes.forEach(function (childNodeEl) {
                Array.prototype.push.apply(nextLevelNodes, this.getChildren(childNodeEl));
            }, this);
            currentLevelNodes = nextLevelNodes;
        }
        return levelCount;
    },
    // get nodes in level order traversal
    getLevelOrderNodes: function (rootEl) {
        const rootElement = getElement(rootEl);
        let pendingNodeElements = [];
        const nodesByLevel = [];
        if (!rootElement) {
            return [];
        }
        pendingNodeElements.push(rootElement);
        while (pendingNodeElements.length) {
            const levelNodeElements = pendingNodeElements;
            pendingNodeElements = [];
            levelNodeElements.forEach(function (node) {
                Array.prototype.push.apply(pendingNodeElements, this.getChildren(node));
            }, this);
            nodesByLevel.push(levelNodeElements);
        }
        return nodesByLevel;
    },
    //
    filterAllowedDropNodes: function (draggedEl) {
        const draggedNodeEl = getElement(draggedEl);
        const opts = this.options;
        const chartElement = this.chart;
        if (!chartElement) {
            return;
        }
        // what is being dragged?  a node, or something within a node?
        const draggableHostEl = draggedNodeEl?.closest?.('[draggable]');
        const draggedRoot = draggableHostEl?.classList.contains('node') ? draggedNodeEl?.closest('.node') : null;
        const draggedParentNodeEl = draggedNodeEl ? this.getParent(draggedNodeEl) : null;
        const pendingNodes = draggedRoot ? [draggedRoot] : [];
        const excludedNodeEls = new Set();
        let currentNode;
        while ((currentNode = pendingNodes.pop()) !== undefined) {
            excludedNodeEls.add(currentNode);
            Array.prototype.push.apply(pendingNodes, this.getChildren(currentNode));
        }
        setState(chartElement, 'dragged', draggedNodeEl);
        findAll(chartElement, '.node').forEach(function (node) {
            node.classList.remove('allowedDrop');
            if (!excludedNodeEls.has(node) && (!opts.sortableSiblings || opts.draggable
                || (draggedRoot && sortablePair(draggedRoot, node)))) {
                if (opts.dropCriteria) {
                    if (draggedNodeEl && opts.dropCriteria(draggedNodeEl, draggedParentNodeEl, node)) {
                        node.classList.add('allowedDrop');
                    }
                }
                else {
                    node.classList.add('allowedDrop');
                }
            }
        });
    },
    //
    dragstartHandler: function (event) {
        const nativeEvent = nativeOf(event);
        const draggedNodeEl = event.draggedNode || getElement(nativeEvent.target);
        const chartElement = this.chart;
        const transformValue = chartElement
            ? (chartElement.style.transform || getWindow().getComputedStyle(chartElement).transform || 'none')
            : 'none';
        if (!nativeEvent.dataTransfer || !draggedNodeEl)
            return;
        nativeEvent.dataTransfer.setData('text/html', 'hack for firefox');
        // if users enable zoom or direction options
        if (transformValue !== 'none') {
            this.createGhostNode({
                sourceNode: draggedNodeEl,
                originalEvent: nativeEvent
            });
        }
        this.filterAllowedDropNodes(draggedNodeEl);
    },
    //
    dragoverHandler: function (event) {
        const nativeEvent = nativeOf(event);
        const dropZoneEl = event.dropZone || getElement(nativeEvent.currentTarget);
        const sorting = this.options.sortableSiblings && getState(this.chart, 'dragged')?.matches('.node');
        const intent = sorting && dropZoneEl ? dropIntent(this, dropZoneEl, nativeEvent) : null;
        if (sorting)
            markDrop(this, dropZoneEl, intent?.marker);
        if (!dropZoneEl?.classList.contains('allowedDrop') || (sorting && !intent)) {
            if (nativeEvent.dataTransfer)
                nativeEvent.dataTransfer.dropEffect = 'none';
        }
        else {
            // default action for drag-and-drop of div is not to drop, so preventing default action for nodes which have allowedDrop class
            //to fix drag and drop on IE and Edge
            if (typeof nativeEvent.preventDefault === 'function') {
                nativeEvent.preventDefault();
            }
        }
    },
    //
    dragendHandler: function () {
        const chartElement = this.chart;
        if (!chartElement) {
            return;
        }
        if (this.options.sortableSiblings) {
            markDrop(this);
            setState(chartElement, 'dragged', null);
        }
        findAll(chartElement, '.allowedDrop').forEach(function (node) {
            node.classList.remove('allowedDrop');
        });
    },
    // when user drops the node, it will be removed from original parent node and be added to new parent node
    touchstartHandler: function (event) {
        const nativeEvent = nativeOf(event);
        if (this.touchHandled)
            return;
        if ('touches' in nativeEvent && nativeEvent.touches.length > 1)
            return;
        this.touchHandled = true;
        this.touchMoved = false; // this is so we can work out later if this was a 'press' or a 'drag' touch
        if (typeof nativeEvent.preventDefault === 'function') {
            nativeEvent.preventDefault();
        }
    },
    //
    touchmoveHandler: function (event) {
        const nativeEvent = nativeOf(event);
        const draggedNodeEl = event.draggedNode || getElement(nativeEvent.currentTarget || nativeEvent.target);
        const chartElement = this.chart;
        let cachedDraggedNodeEl;
        let touchedElement;
        let candidateDropNodeEl;
        if (!this.touchHandled)
            return;
        if ('touches' in nativeEvent && nativeEvent.touches.length > 1)
            return;
        if (typeof nativeEvent.preventDefault === 'function') {
            nativeEvent.preventDefault();
        }
        if (!this.touchMoved) {
            // we do not bother with createGhostNode (dragstart does) since the touch event does not have a dataTransfer property
            this.filterAllowedDropNodes(draggedNodeEl); // will also cache the dragged node on the chart element for us
            // create an image which can be used to illustrate the drag (our own createGhostNode)
            cachedDraggedNodeEl = chartElement ? getElement(getState(chartElement, 'dragged')) : null;
            if (!cachedDraggedNodeEl) {
                return;
            }
            this.touchDragImage = this.createDragImage(nativeEvent, cachedDraggedNodeEl);
        }
        this.touchMoved = true;
        // move our dragimage so it follows our finger
        this.moveDragImage(nativeEvent, this.touchDragImage ?? null);
        touchedElement = getDocument().elementFromPoint(nativeEvent.touches[0].clientX, nativeEvent.touches[0].clientY);
        candidateDropNodeEl = touchedElement && typeof touchedElement.closest === 'function'
            ? touchedElement.closest('div.node')
            : null;
        if (this.options.sortableSiblings) {
            const point = nativeEvent.touches[0];
            candidateDropNodeEl = touchedElement && gapTarget(this, touchedElement, point) || candidateDropNodeEl;
            const intent = candidateDropNodeEl && dropIntent(this, candidateDropNodeEl, point);
            markDrop(this, candidateDropNodeEl, intent?.marker);
            if (!intent)
                candidateDropNodeEl = null;
        }
        if (candidateDropNodeEl && candidateDropNodeEl.classList && candidateDropNodeEl.classList.contains('allowedDrop')) {
            this.touchTargetNode = candidateDropNodeEl;
        }
        else {
            this.touchTargetNode = null;
        }
    },
    //
    touchendHandler: function (event) {
        const nativeEvent = nativeOf(event);
        let firstTouch;
        let targetEl;
        let fakeMouseClickEvent;
        if (!this.touchHandled) {
            return;
        }
        this.destroyDragImage();
        if (this.touchMoved) {
            // we've had movement, so this was a 'drag' touch
            if (this.touchTargetNode) {
                const point = this.options.sortableSiblings && nativeEvent.changedTouches?.[0];
                const syntheticDropEvent = { dropZone: this.touchTargetNode, ...(point ? { clientX: point.clientX, clientY: point.clientY } : {}) };
                this.dropHandler(syntheticDropEvent);
                this.touchTargetNode = null;
            }
            this.dragendHandler();
        }
        else {
            // we did not move, so this was a 'press' touch (fake a click)
            firstTouch = nativeEvent.changedTouches[0];
            targetEl = nativeEvent.target;
            fakeMouseClickEvent = new (getWindow().MouseEvent)('click', {
                bubbles: true,
                cancelable: true,
                view: getWindow(),
                screenX: firstTouch.screenX,
                screenY: firstTouch.screenY,
                clientX: firstTouch.clientX,
                clientY: firstTouch.clientY,
                ctrlKey: nativeEvent.ctrlKey,
                altKey: nativeEvent.altKey,
                shiftKey: nativeEvent.shiftKey,
                metaKey: nativeEvent.metaKey,
                button: 0
            });
            targetEl?.dispatchEvent(fakeMouseClickEvent);
        }
        this.touchHandled = false;
    },
    //
    createDragImage: function (event, sourceEl) {
        const clonePreview = function (element) {
            const clone = element.cloneNode(false);
            Array.from(element.childNodes).forEach(function (child) {
                if (isElementNode(child) && child.matches('.node, .nodes')) {
                    return;
                }
                clone.appendChild(isElementNode(child) ? clonePreview(child) : child.cloneNode(true));
            });
            return clone;
        };
        const dragImageEl = clonePreview(sourceEl);
        this.copyStyle(sourceEl, dragImageEl);
        if (sourceEl.querySelector(':scope > .node, :scope > .nodes')) {
            const style = getWindow().getComputedStyle(sourceEl);
            const title = sourceEl.querySelector(':scope > .title');
            const content = sourceEl.querySelector(':scope > .content');
            const horizontalInset = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight)
                + parseFloat(style.borderLeftWidth) + parseFloat(style.borderRightWidth);
            const verticalInset = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom)
                + parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
            if (title) {
                dragImageEl.style.width = (Math.max(title.offsetWidth, content ? content.offsetWidth : 0) + horizontalInset) + 'px';
                dragImageEl.style.height = (title.offsetHeight + (content ? content.offsetHeight : 0) + verticalInset) + 'px';
                dragImageEl.style.display = 'block';
            }
        }
        dragImageEl.style.top = dragImageEl.style.left = '-9999px';
        const sourceRect = sourceEl.getBoundingClientRect();
        const sourcePoint = this.getTouchPoint(event);
        this.touchDragImageOffset = { x: sourcePoint.x - sourceRect.left, y: sourcePoint.y - sourceRect.top };
        dragImageEl.style.opacity = '0.5';
        getDocument().body.appendChild(dragImageEl);
        return dragImageEl;
    },
    //
    destroyDragImage: function () {
        if (this.touchDragFrame !== undefined && this.touchDragFrame !== null) {
            if (getWindow().cancelAnimationFrame) {
                getWindow().cancelAnimationFrame(this.touchDragFrame);
            }
            else {
                getWindow().clearTimeout(this.touchDragFrame);
            }
        }
        if (this.touchDragImage && this.touchDragImage.parentElement)
            this.touchDragImage.parentElement.removeChild(this.touchDragImage);
        this.touchDragImageOffset = null;
        this.touchDragImage = null;
        this.touchDragFrame = null;
        this.touchDragPoint = null;
    },
    //
    copyStyle: function (sourceEl, targetEl) {
        // remove potentially troublesome attributes
        const badAttributes = ['id', 'class', 'style', 'draggable'];
        badAttributes.forEach(function (attributeName) {
            targetEl.removeAttribute(attributeName);
        });
        // copy canvas content
        if (sourceEl instanceof HTMLCanvasElement && targetEl instanceof HTMLCanvasElement) {
            const sourceCanvas = sourceEl;
            const targetCanvas = targetEl;
            targetCanvas.width = sourceCanvas.width;
            targetCanvas.height = sourceCanvas.height;
            targetCanvas.getContext('2d')?.drawImage(sourceCanvas, 0, 0);
        }
        // copy style (without transitions)
        const computedStyle = getWindow().getComputedStyle(sourceEl);
        ['display', 'box-sizing', 'position', 'top', 'left', 'right', 'bottom', 'width', 'height', 'min-width',
            'max-width', 'min-height', 'max-height', 'margin', 'padding', 'border', 'border-radius', 'background',
            'color', 'font', 'line-height', 'text-align', 'text-overflow', 'white-space', 'overflow', 'opacity',
            'transform', 'transform-origin', 'grid-template-columns', 'gap', 'align-items', 'justify-content', 'box-shadow']
            .forEach(function (property) { targetEl.style.setProperty(property, computedStyle.getPropertyValue(property)); });
        targetEl.style.pointerEvents = 'none';
        // and repeat for all children
        childrenOf(sourceEl).filter(child => !child.matches('.node, .nodes'))
            .forEach((child, index) => {
            const target = targetEl.children[index];
            if (target && isStyledElement(target))
                this.copyStyle(child, target);
        });
    },
    //
    getTouchPoint: function (event) {
        const nativeEvent = nativeOf(event);
        const point = 'touches' in nativeEvent ? nativeEvent.touches[0] : nativeEvent;
        return {
            x: point.clientX,
            y: point.clientY
        };
    },
    //
    moveDragImage: function (event, dragImageEl) {
        if (!event || !dragImageEl)
            return;
        const orgChartMaster = this;
        this.touchDragPoint = this.getTouchPoint(event);
        if (this.touchDragFrame !== undefined && this.touchDragFrame !== null) {
            return;
        }
        const schedule = getWindow().requestAnimationFrame
            ? getWindow().requestAnimationFrame.bind(getWindow())
            : function (callback) { return getWindow().setTimeout(callback, 0); };
        this.touchDragFrame = schedule(function () {
            orgChartMaster.touchDragFrame = null;
            const touchPoint = orgChartMaster.touchDragPoint;
            const dragImageStyle = dragImageEl.style;
            dragImageStyle.position = 'fixed';
            dragImageStyle.pointerEvents = 'none';
            dragImageStyle.zIndex = '999999';
            if (touchPoint && orgChartMaster.touchDragImageOffset) {
                dragImageStyle.left = '0';
                dragImageStyle.top = '0';
                dragImageStyle.transform = 'translate(' + Math.round(touchPoint.x - orgChartMaster.touchDragImageOffset.x)
                    + 'px, ' + Math.round(touchPoint.y - orgChartMaster.touchDragImageOffset.y) + 'px)';
            }
        });
    },
    //
    bindDragDrop: function (nodeEl) {
        const nodeElement = getElement(nodeEl);
        if (!nodeElement) {
            return;
        }
        if (getState(nodeElement, 'dragDropBound')) {
            return;
        }
        setState(nodeElement, 'dragDropBound', true);
        const bind = (eventType, handler) => {
            nodeElement.addEventListener(eventType, event => {
                let node = isElementNode(event.target) ? event.target.closest('.node') : null;
                if (this.options.sortableSiblings && (eventType === 'dragover' || eventType === 'drop')
                    && isElementNode(event.target) && 'clientX' in event && 'clientY' in event) {
                    node = gapTarget(this, event.target, event) || node;
                    if (!node)
                        markDrop(this);
                }
                if (node && (!this.options.sortableSiblings || node.closest('.orgchart') === this.chart)
                    && (nodeElement === this.chart || node === nodeElement)) {
                    handler.call(this, { draggedNode: node, dropZone: node, originalEvent: event });
                }
            }, { passive: false, signal: this.listeners.signal });
        };
        bind('dragstart', this.dragstartHandler);
        bind('dragover', this.dragoverHandler);
        bind('dragend', this.dragendHandler);
        if (this.options.sortableSiblings) {
            nodeElement.addEventListener('dragleave', event => {
                const marked = getState(nodeElement, 'dropMarker');
                if (marked && (!isElementNode(event.relatedTarget) || !marked.contains(event.relatedTarget)))
                    markDrop(this);
            }, { signal: this.listeners.signal });
        }
        bind('drop', this.dropHandler);
        bind('touchstart', this.touchstartHandler);
        bind('touchmove', this.touchmoveHandler);
        bind('touchend', this.touchendHandler);
        bind('touchcancel', () => {
            this.destroyDragImage();
            this.touchHandled = false;
            this.touchTargetNode = null;
            this.dragendHandler();
        });
    },
    // create node
};
function getPngDataURL(canvas) {
    const url = canvas.toDataURL('image/png');
    const prefix = 'data:image/png;base64,';
    if (!url.startsWith(prefix) || url.length === prefix.length) {
        throw new Error('Chart export failed: the browser could not encode the canvas as a PNG');
    }
    return url;
}
const exportMethods = {
    exportPDF: async function (canvas, exportFilename, exportScale = 1) {
        let doc;
        const scale = exportScale > 0 ? exportScale : 1;
        // jsPDF clamps each page edge independently at 14,400 pt (10,800 of its default px units).
        // Fit both the page and its image uniformly so the far edge isn't silently cropped.
        const pageScale = Math.min(1 / scale, 10800 / Math.max(canvas.width, canvas.height));
        const docWidth = canvas.width * pageScale;
        const docHeight = canvas.height * pageScale;
        const PDF = (await import('jspdf')).jsPDF;
        if (typeof PDF !== 'function') {
            throw new Error('PDF export requires jsPDF');
        }
        const png = getPngDataURL(canvas);
        if (docWidth > docHeight) {
            doc = new PDF({
                orientation: 'landscape',
                unit: 'px',
                format: [docWidth, docHeight]
            });
        }
        else {
            doc = new PDF({
                orientation: 'portrait',
                unit: 'px',
                format: [docHeight, docWidth]
            });
        }
        doc.addImage(png, 'png', 0, 0, docWidth, docHeight);
        doc.save(exportFilename + '.pdf');
    },
    //
    exportPNG: function (canvas, exportFilename) {
        const navigatorObject = getWindow().navigator;
        const chartContainerElement = this.chartContainer;
        let downloadButtonClassName;
        let downloadAnchorElement;
        if (!chartContainerElement) {
            return;
        }
        if (typeof navigatorObject.msSaveBlob === 'function' && typeof canvas.msToBlob === 'function') {
            const blob = canvas.msToBlob();
            if (!blob || blob.size === 0)
                throw new Error('Chart export failed: the browser returned an empty PNG');
            navigatorObject.msSaveBlob(blob, exportFilename + '.png');
        }
        else {
            const url = getPngDataURL(canvas);
            downloadButtonClassName = 'download-btn' + (this.options.chartClass !== '' ? ' ' + this.options.chartClass : '');
            const chartClassNames = this.options.chartClass.split(/\s+/).filter(Boolean);
            downloadAnchorElement = findAll(chartContainerElement, 'a.download-btn').find(function (anchorElement) {
                return chartClassNames.every(function (className) {
                    return anchorElement.classList.contains(className);
                });
            });
            if (!downloadAnchorElement) {
                downloadAnchorElement = getDocument().createElement('a');
                downloadAnchorElement.className = downloadButtonClassName;
                chartContainerElement.appendChild(downloadAnchorElement);
            }
            this.downloadAnchorElement = downloadAnchorElement;
            downloadAnchorElement.setAttribute('download', exportFilename + '.png');
            downloadAnchorElement.setAttribute('href', url);
            downloadAnchorElement.click();
        }
    },
    //
    export: function (exportFilename, exportFileextension) {
        const orgChart = this;
        const chartContainerElement = this.chartContainer;
        let maskElement;
        let sourceChartElement;
        exportFilename = (typeof exportFilename !== 'undefined') ? exportFilename : this.options.exportFilename;
        const extension = exportFileextension ?? this.options.exportFileextension;
        if ((this.exportState && this.exportState.active) || (chartContainerElement
            && findAll(chartContainerElement, '.spinner').some(function (spinner) {
                return !spinner.closest('.mask.hidden');
            }))) {
            return false;
        }
        sourceChartElement = this.chart;
        if (!chartContainerElement || !sourceChartElement || !chartContainerElement.contains(sourceChartElement)) {
            return false;
        }
        maskElement = chartContainerElement.querySelector('.mask');
        if (!maskElement) {
            maskElement = getDocument().createElement('div');
            maskElement.className = 'mask';
            maskElement.insertAdjacentHTML('beforeend', `<i class="${this.options.icons.theme} ${this.options.icons.spinner} spinner"></i>`);
            chartContainerElement.appendChild(maskElement);
        }
        else {
            maskElement.classList.remove('hidden');
        }
        this.exportMaskElement = maskElement;
        const exportState = { active: true, mask: maskElement };
        this.exportState = exportState;
        const exportToken = String(++exportSequence);
        const originalExportToken = sourceChartElement.getAttribute('data-orgchart-export');
        sourceChartElement.setAttribute('data-orgchart-export', exportToken);
        chartContainerElement.classList.add('canvasContainer');
        const horizontal = orgChart.options.direction === 'l2r' || orgChart.options.direction === 'r2l';
        const width = horizontal ? sourceChartElement.clientHeight : sourceChartElement.clientWidth;
        const height = horizontal ? sourceChartElement.clientWidth : sourceChartElement.clientHeight;
        const requestedScale = orgChart.options.exportScale;
        // Limit each edge and the total backing store *before* html2canvas allocates it.
        const exportScale = Math.min(Number.isFinite(requestedScale) && requestedScale > 0 ? requestedScale : 1, 16384 / Math.max(width, height), Math.sqrt(16777216 / (width * height)));
        const renderer = (...args) => import('html2canvas').then(module => module.default(...args));
        const result = Promise.resolve().then(function () {
            if (!exportState.active) {
                throw new Error('Chart was destroyed during export');
            }
            if (typeof renderer !== 'function') {
                throw new Error('Chart export requires html2canvas');
            }
            return renderer(sourceChartElement, {
                'width': width,
                'height': height,
                'scale': exportScale,
                'useCORS': true,
                'onclone': function (cloneDoc) {
                    let clonedChartElement = cloneDoc.querySelector('[data-orgchart-export="' + exportToken + '"]');
                    const clonedContainerElement = clonedChartElement ? clonedChartElement.parentElement : cloneDoc.querySelector('.canvasContainer');
                    if (!clonedContainerElement) {
                        return;
                    }
                    clonedContainerElement.style.overflow = 'visible';
                    clonedChartElement = clonedChartElement || findAll(clonedContainerElement, '.orgchart').find(function (chartEl) {
                        return !chartEl.classList.contains('hidden');
                    }) || null;
                    if (clonedChartElement) {
                        clonedChartElement.style.transform = '';
                    }
                }
            });
        })
            .then(async function (canvas) {
            if (!exportState.active || orgChart.chart !== sourceChartElement) {
                throw new Error('Chart was destroyed during export');
            }
            if (extension.toLowerCase() === 'pdf') {
                await orgChart.exportPDF(canvas, exportFilename, exportScale);
            }
            else {
                orgChart.exportPNG(canvas, exportFilename);
            }
            return canvas;
        }).catch(function (error) {
            sourceChartElement.dispatchEvent(createTriggeredEvent('export-error.orgchart', { error: error }));
            throw error;
        }).finally(function () {
            exportState.active = false;
            maskElement.classList.add('hidden');
            if (originalExportToken === null) {
                sourceChartElement.removeAttribute('data-orgchart-export');
            }
            else {
                sourceChartElement.setAttribute('data-orgchart-export', originalExportToken);
            }
            if (orgChart.exportState === exportState) {
                chartContainerElement.classList.remove('canvasContainer');
                orgChart.exportState = null;
            }
        });
        exportState.promise = result;
        return result;
    }
};
export { dropIntent, minimapMethods, viewportMethods, datasourceMethods, visibilityMethods, dragDropMethods, exportMethods, getState, setState, mergeChartOptions, findDataLocation, cloneDatasource, usesCompactLayout, prepareNodeData, createTriggeredEvent };
