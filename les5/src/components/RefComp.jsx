import { useRef, useState } from 'react'
import { Button, Input } from 'antd';

export default function RefComp() {
    const ref = useRef(null); // хук
    const [count, setCount] = useState(0);
    const countRef = useRef(0); 

    const onFocus = () => {
        ref.current.focus();
        console.log(ref.current.value);
    }
    const increment = () => {
        countRef.current++;
        console.log(countRef);
    }
  return (
    <div id='sdvks' style={{width: '800px', margin: '0 auto'}}>
        <div style={{display: "flex", gap: '20px'}}>
            <Input type="text" ref={ref} />
            <Button type='primary' onClick={onFocus}>Focus</Button>

        </div>

        <div>
            <h2>Без рендерингов</h2>
            <p>{countRef.current}</p>
            <Button onClick={increment}>Plus</Button>
        </div>
        <div>
            <h2>С рендерингом</h2>
            <p>{count}</p>
            <Button onClick={() => setCount(count + 1)}>Plus</Button>
        </div>
    </div>
  )
}
