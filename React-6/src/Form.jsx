import { useState } from "react"

export default function Form(){
    let [fullName,setFullName] = useState("");

    let handleNameChange =(event)=>{
        setFullName(event.target.value);
    }

    return(
        <form>
            <input placeholder="Enter your Full Name" value={fullName} onChange={handleNameChange}></input>
            <button>Submit</button>
        </form>
    )
}