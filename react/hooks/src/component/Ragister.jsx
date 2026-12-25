import { useState } from "react";

const Ragister = () => {

  const [loginData, setLoginData] = useState({
    userName: "",
    fullName: "",
    password: "",
    phone: "",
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
      <div>Ragister form</div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="userName"
          value={loginData.userName}
          placeholder="Enter your UserName"
          className="border"
          onChange={handleChange}
        />
        <input
          type="text"
          name="fullName"
          value={loginData.fullName}
          placeholder="Enter your FullName"
          className="border"
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          value={loginData.password}
          placeholder="Your Password"
          className="border"
          onChange={handleChange}
        />
         <input
          type="number"
          name="phone"
          value={loginData.phone}
          placeholder="Enter your Phone"
          className="border"
          onChange={handleChange}
        />
        <button
          type="submit"
          className="border py-2 px-5 bg-blue-400 hover:bg-blue-600"
        >
          Ragister
        </button>
      </form>
    </>
  );
};

export default Ragister;