import { useState } from "react";

function Country() {
    const [name, setName] = useState("United States")
    const [gold, setGold] = useState(0);

    function handleClick() {
        setGold(gold + 1);
    }

    return (
        <div className="country" style={{borderBottom: '1px solid black', paddingLeft:'5px'}}>
        <h1>{name}</h1>
        
        <p>Gold Medals: {gold}</p>
        <button onClick={handleClick} style={{marginBottom:'10px'}}>
          Add Gold Medal
        </button>
        </div>
    );

}
export default Country;