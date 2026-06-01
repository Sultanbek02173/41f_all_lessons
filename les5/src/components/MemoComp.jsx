import { useMemo, useState } from "react"

export default function MemoComp() {
    const [text, setText] = useState(''); 

    const hardFunction = useMemo(() => {
        console.log('Тяжелое вычисление');
        let total = 0;
        for (let i = 0; i < 100000000; i++) {
            total += i
        }

        return total;
    }, []); 

    // const result = hardFunction()
  return (
    <div>
        <input type="text" value={text} onChange={(e) => setText(e.target.value)} />
        <p>{hardFunction}</p>
    </div>
  )
}
