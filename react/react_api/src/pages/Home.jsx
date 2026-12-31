// import { Link } from 'react-router-dom';
// import shoping_image from '../assets/shoping_image.jpg'
// const Home = () => {
//   return (
//     <>
//       {/* <div className="w-full h-[90vh] flex justify-center items-center">
//         <div className="text-3xl">Welcome to My Store</div>
//       </div>
//      */}
      
//         <div className='h-full w-full relative flex justify-center items-center'>
//           <img className='h-[94vh] w-full' src={shoping_image} alt="image not found" />
//           <div className='absolute text-center'>
//             <div className=' text-white text-3xl font-extrabold m-5'>Welcome to My Store</div>
//             <Link to={"/login"} className='border p-2 bg-green-500 ps-5 pe-5 rounded-md hover:bg-green-700'>Login</Link>
//           </div>
//         </div>
        
      
//      </>
//   );
// };

// export default Home;


import { useTheme } from "../context/ThemeContext";

const Home = () => {
  const { isDark } = useTheme();

  return (
    <>
      <div
        className={`w-full h-[90vh] flex justify-center items-center ${isDark ? "bg-black" : ""}`}
      >
        <div className={`text-3xl ${isDark ? "text-white" : ""}`}>
          Welcome to My Store
        </div>
      </div>
    </>
  );
};

export default Home;