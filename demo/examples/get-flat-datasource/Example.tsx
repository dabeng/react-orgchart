import { useRef, useState } from 'react';
import { OrgChart, type ChartOptions, type ChartHandle } from '@dabeng/react-orgchart';
import '@dabeng/react-orgchart/style.css';

export const options: Omit<ChartOptions, 'data'> = {
  draggable: true,
};

export default function Example() {
  const [list, setList] = useState<HTMLUListElement | null>(null);
  const chart = useRef<ChartHandle>(null);
  const [json, setJson] = useState("");
  return <>
    <ul hidden ref={setList}>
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
    {list && <OrgChart ref={chart} data={list} {...options} />}
    <button onClick={() => setJson(JSON.stringify(chart.current?.getFlatDatasource(), null, 2))}>Export flat records</button>
    <pre>{json}</pre>
  </>;
}
