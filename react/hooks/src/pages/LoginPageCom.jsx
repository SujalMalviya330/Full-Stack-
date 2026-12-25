import { useState } from 'react'
import orientalLogo from '../assets/orientalLogo.jpeg'
const LoginPageCom = () => {
  const [loginData, setUserName]=useState({
    userName: "",
    password: ""
  });

   const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Ragister Successfull", loginData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setLoginData((previous) => ({ ...previous, [name]: value }));
  };
  return (
    <>
    <div className='flex justify-center mt-25 text-center '>
      <div className='border-2 rounded-2xl'>
        <div className='border w-sm rounded-t-2xl  bg-blue-400'>
        <div className='flex justify-center'>
          <img className='w-12 m-3' src={orientalLogo} alt="logo" />
        </div>
      </div>
      
      <form onSubmit={handleSubmit} >
        <div className='flex flex-col gap-0 items-center'>
        <p className='mt-5 mb-4 text-2xl  font-black'>Oriental Captive Portal</p>

        <input 
          className='border-2 w-70 h-10 rounded mt-10 ps-4  hover:bg-blue-50 hover:border-green-400' 
          type="text" 
          name='userName' 
          value={loginData.userName}
          id='userName' 
          placeholder='Username'
          onChange={handleChange}
        />

        <input 
          className='border-2 w-70 h-10 rounded m-10 ps-4 hover:bg-blue-50 hover:border-green-400' 
          type="password" 
          name='password' 
          value={loginData.password}
          id='password' 
          placeholder='Password'
          onChange={handleChange}
        />

        <button type='submit' className='border-2 border-blue-500 rounded-2xl bg-blue-300 p-2 m-6 mb-10 w-50 text-2xl font-medium hover:bg-blue-400'>Login</button>
      </div>
      </form>

      </div>
    </div>
    </>
  )
}

export default LoginPageCom