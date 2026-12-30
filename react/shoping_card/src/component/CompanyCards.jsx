import { FaRegBookmark } from "react-icons/fa";
const CompanyCards = () => {
  return (
    <>
    <div className="border-2 rounded-md  w-70 m-3 p-5 bg-white">
      <div className="flex justify-between">
        <img  className=" h-10 rounded-full" src="https://up.yimg.com/ib/th/id/OIP.VWR0Ei6K5EOuSfmvMtKarAHaHa?pid=Api&rs=1&c=1&qlt=95&w=124&h=124" alt="img not found" />

        <p className="flex gap-1 items-center border ps-1 pe-1 p-1 bg-gray-200 rounded text-sm h-min">Saved <FaRegBookmark/></p>
      </div>

      <div>
        <h2 className="text-2xl font-bold mt-3">Amazon <span className="text-sm font-light">5 days ago</span></h2>
        
      </div>

    </div>
    </>
  )
}

export default CompanyCards