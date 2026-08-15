function handleClick(){
    console.log("Hello!");
}

function handleMouseOver(){
    console.log("Bye!");
}

function handleDblClick(){
    console.log("Oii!");
}

export default function Button(){
    return (
        <div>
            <button onClick={handleClick}>Click me</button>
            <p onMouseOver={handleMouseOver}>Mouse Over here!</p>
            <button onDoubleClick={handleDblClick}>Double Click me!</button>
        </div>
    )
}