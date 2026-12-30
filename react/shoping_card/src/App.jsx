import chappal from './assets/chappal.avif'
import shose1 from './assets/shose1.avif'
import shose2 from './assets/shose2.jpeg'
import shose3 from './assets/shose3.jpeg'
import shose4 from './assets/shose4.jpeg'
import shose5 from './assets/shose5.jpeg'
import Home from "./pages/Home"
import CompanyCard from './component/CompanyCards'

const App = () => {
  return (
    <>

    {/* ******----this is first card---********* */}

    {/* <div className="text-center text-4xl bg-orange-300 p-3">
        <h2>Shoping Adda</h2>
    </div>

    
    <div className='flex'>
      <Home image={chappal} prName = "slipper" prPrize="💰1200"/>
      <Home image={shose1} prName = "shoes" prPrize="4999"/>
      <Home image={shose2} prName = "rohit" prPrize="5499"/>
      <Home image={shose3} prName = "sujal" prPrize="6499"/>
      <Home image={shose4} prName = "shoes" prPrize="3499"/>
      <Home image={shose5} prName = "shoes" prPrize="2499"/>
      
    </div> */}

    {/* ***---- This is CompanyCard---******* */}

    <div>
      <CompanyCard/>
    </div>
    </>
  )
}

export default App