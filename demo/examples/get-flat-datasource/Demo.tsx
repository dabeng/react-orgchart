import { OrgChart } from '../../../src/library';
import { Workbench, useDemo } from '../../Workbench';
import { options } from './Example';

export default function Demo() {
  const demo = useDemo(null, options);
  return <Workbench demo={demo} actions={<button onClick={() => demo.inspect('flat', true)}>Export flat datasource</button>}>
    <ul hidden ref={demo.attachList}>
    <li data-id="n1">Lao Lao
      <ul>
        <li data-id="n2">Bo Miao</li>
        <li data-id="n3">Su Miao
          <ul>
            <li data-id="n4">Tie Hua</li>
            <li data-id="n5">Hei Hei
              <ul>
                <li data-id="n6">Pang Pang</li>
                <li data-id="n7">Xiang Xiang</li>
              </ul>
            </li>
          </ul>
        </li>
      </ul>
    </li>
  </ul>
    {demo.data && <OrgChart {...demo.chartProps} />}
  </Workbench>;
}
