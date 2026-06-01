import { memo } from "react";

function Child({onPlus}) {
    console.log('компонент рендериться');
    
  return (
    <button onClick={onPlus}>Child</button>
  )
}


export default memo(Child);