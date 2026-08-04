import { useState } from "react"

export default function Counter () {
    const counterStyle={
     border: '3px solid green',
     borderRadius: '50px',
     padding:'30px'
    }
    const [count, setCount] = useState(0);

    const updateState = () =>{
      const newCount= count+1;
      setCount(newCount) ;
    }
    return(
        <div style={counterStyle}>
            <h4>Count: {count} </h4>
            <button onClick={updateState}>Add</button>
        </div>
    )
}