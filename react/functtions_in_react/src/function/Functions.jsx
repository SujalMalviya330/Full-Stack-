const Functions = () => {

  const btnClick =()=>{

    console.log("button is clicked");
    
  }

  const weelControl =(elem)=>{
    console.log("Sart",elem);
  }
  return (

    <>

    
    {/* onClick Function */}

    <div>
      {/* call Function */}
      <button onClick={btnClick} className="border rounded-md p-2 bg-amber-200 font-bold">Click me1</button>

      {/* Create function */}
      <button onClick={()=>{
        console.log("this my site");}}
        className="border rounded-md p-2 ms-5 bg-amber-200 font-bold"
      >Click me</button>
    </div>


    {/* Onchange Function */}
    <div className="grid gap-3">
        <input onChange={()=>{console.log("User is typing");
        }} className="border bg-gray-200 m-5" type="text" placeholder="onchange function" />


      {/* Show detailed */}
        <input onChange={(elem)=>{console.log(elem);
        }} className="border bg-gray-200 m-5" type="text" placeholder=" Show detailed"/>

      {/* Show name of Element */}
        <input onChange={(elem)=>{console.log(elem.target);
        }} className="border bg-gray-200 m-5" type="text" placeholder="Show name of Element"/>

      {/* Show value */}
        <input onChange={(elem)=>{console.log(elem.target.value);
        }} className="border bg-gray-200 m-5" type="text" placeholder="Show value" />
    </div>

    {/* delta  Scroling */}
    <div onWheel={(elem)=>{
      weelControl(elem.deltaZ);  
    }}>
      <div className="h-screen bg-amber-400 text-center">page1</div>
      <div className="h-screen bg-amber-300 text-center">page2</div>
      <div className="h-screen bg-amber-200 text-center">page3</div>
    </div>

    
    </>
  )
}

export default Functions