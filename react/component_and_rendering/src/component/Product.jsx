const Product = (props) => {

    function AddtoCard(){
        console.log(props.pdtName);
        
    }
    // function AddtoCart(){
    //     props.selectedProduct(props.pdtName);
    // }
  return (
    <>
    {/* <div className="border rounded m-3 p-5 w-lg">
        <div className="text-lg font-bold text-red-400">{props.pdtName}</div>
        <button
            className="border px-5 py-3 bg-blue-400 hover:bg-blue-700 text-white rounded"
            onClick={AddtoCart}
            >
            Add to Card
        </button>
    </div> */}
    {/* <div className="text-center text-3xl">Product</div> */}
    <div className="text-center  mt-12">
        <div className="border rounded m-3 ms-127 p-3 w-lg text-red-700">
            <div>{props.pdtName}</div>
            <button className="border m-3 p-2 rounded-2xl text-light bg-blue-400 hover:bg-blue-500"
                onClick={AddtoCard}>
                    Add To Card
            </button>
        </div>
        
    </div>
    </>
  )
}

export default Product