import Product from "../component/Product";
const Home = () => {

  function selectedProduct(productName){
    console.log(productName);
  }

    // function selectedProduct(productName){
    //     console.log(productName);
    // }
  return (
    <>
    {/* <div>Home</div>

    <Product selectedProduct={selectedProduct} pdtName="Laptop"/>
    <Product selectedProduct={selectedProduct} pdtName="Mobile"/> */}
    <div className="text-center text-3xl">Home</div>
    

    <Product selectedProduct = {selectedProduct} pdtName="Laptop"/>
    <Product selectedProduct = {selectedProduct} pdtName="Mobile"/>
    </>
  )
}

export default Home