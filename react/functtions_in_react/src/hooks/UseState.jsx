import { useState } from "react"

const UseState = () => {

      const [first , setFirst] = useState([21,34,43,45]);
        
  
  function incre(){

    first();
    console.log(first);
    

    
   
      
      
  }




  

  return (
    <>
    <div className="border bg-amber-200 flex justify-center items-center w-md ms-140 mt-50">
      <div className="border bg-amber-600 text-center">
        <h1 className="border rounded-md bg-gray-200 p-5 w-min">{num}</h1>
        <div>
            <button onClick={incre()}
              
             className="border rounded-md p-3 bg-purple-600 text-white font-bold">Increace</button>
           
        </div>
      </div>
    </div>
    </>
  )
}

export default UseState