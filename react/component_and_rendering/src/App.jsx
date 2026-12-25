

import Ragister from "./component/ragister"
import Student from "./component/Student"
import Home from "./pages/Home"

const App = () => {
  // function handleClick(){
  //   alert("Button was clicked!")
  // }
  return (
    <>
    <div className="text-center text-3xl">App</div>

    <Home/>
    <Ragister/>
    <Student/>

    {/* <div className="text-center">
      <button className="border bg-red-300 rounded mt-5" onClick={handleClick}>Click me</button>
    </div> */}
    
    
    </>
  )
}

export default App