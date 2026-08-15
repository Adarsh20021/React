import { useState } from "react"

function init() {
    console.log("init was executed");
    return Math.random();
}

export default function Counter(){
    let [count, setCount] = useState(init);
    console.log("Component is rendered!");
    // console.log(`count = ${count}`);

    let incCount = ()=>{
        setCount((currCount)=>{
            return currCount + 1;
        });
        // console.log(`inside incCount,count = ${count}`)
    }

    return(
        <div>
            <h3>Count = {count}</h3>
            <button onClick={incCount}>Increase Count</button>
        </div>
    )
}