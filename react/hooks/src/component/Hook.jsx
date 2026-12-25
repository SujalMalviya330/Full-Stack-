import { useState } from "react";

const Hook = () => {
    const[text,setText] = useState("");
      function taketext(e){
        setText(e.target.value);
      }
  return (
    <>
    <div>Hook</div>
    <input type="text" name="sometext" id="sometext" className="border" onChange={taketext}/>

    <p>{text}</p>
    </>
  )
}

export default Hook