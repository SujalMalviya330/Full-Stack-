import { useState } from "react"

const LoginPage = () => {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit=(e)=>{
        e.preventDefault();
        const loginDataPacket = {
            username: username,
            password: password,
        };

        console.log("Login Successfull", loginDataPacket);
        
    };
  return (
    <>
    <form onSubmit={handleSubmit}>
        <input 
            className="border" 
            type="text" 
            name="username" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            placeholder="Enter your user name"
        />

        <input 
            className="border" 
            type="password" 
            name="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder="enter your password"
        />
        
        <button type="submit" className="border py-2 px-5">Lohin</button>
    </form>
    </>
  )
}

export default LoginPage