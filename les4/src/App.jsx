import { useState } from "react";
import Users from "./components/Users";

export default function App() {

    const [number, setNumber] = useState(0);

    let num = 10;
    const plusNum = () => {
        if(number < 10){
            setNumber(number + 1);
        }
        num += 1;
        console.log(num);
    }

    const minusNum = () => {
        if(number > 0){
            setNumber(number - 1)
        }
    }

    const reset = (num) => {
        if(num !== 0){
            setNumber(num);
        }
    }
  return (
    <div>
        <h1>Счетчик</h1>
        <p>Счет: {num}</p>
        <p>Счет: {number}</p>
        <button onClick={plusNum}>PLus</button>
        <button onClick={minusNum}>Minus</button>
        <button onClick={() => {reset(0)}}>Reset</button>

        <Users />
    </div>
  )
}
