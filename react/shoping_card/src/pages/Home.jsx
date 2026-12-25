
const Home = (HomeData) => {
  return (
    <>
    
     
      <div className="border border-orange-500 bg-gray-300 rounded-2xl mt-10 w-70 p-5 m-5 hover:bg-amber-100 ">
        <div className=" h-40 m-2 mb-5">
          <img className='mb-5' src={HomeData.image} alt={HomeData.prName}/>
        </div>
        <p>
          <span className='font-bold'>Product name: </span>
          <span>{HomeData.prName}</span>
        </p>
        <p>
          <span className='font-bold'>Product prize: </span>
          <span>{HomeData.prPrize}</span>
        </p>
        </div>

        
     
    </>
  )
}

export default Home