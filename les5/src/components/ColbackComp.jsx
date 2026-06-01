import { useCallback, useState } from "react"
import Child from "../ui/Child";

export default function ColbackComp() {
    const [num, setNum] = useState(0);

    const handlerPlus = useCallback(() => {
        console.log('click');
    }, []);  

  return (
    <div>
        <h2>{num}</h2>

        <button onClick={() => setNum(num + 1)}>+</button>
        <Child onPlus={handlerPlus} />
    </div>
  )
}
