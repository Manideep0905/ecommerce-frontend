import { useState } from "react";
import { API_BASE_URL } from "../util.js";

function Register() {

    const [username, setUsername] = useState("");
    const [firstname, setFirstname] = useState("");
    const [lastname, setLastname] = useState("");
    const [emailAddress, setEmailAddress] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPass, setConfirmPass] = useState("");

    const [usernameErr, setUserNameErr] = useState("");
    const [passwordErr, setPasswordErr] = useState("");
    const [confirmPassErr, setConfirmPassErr] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const registerUrl = `${API_BASE_URL}/api/register`;

        const registerInfo = {
            username: username,
            first_name: firstname,
            last_name: lastname,
            email: emailAddress,
            password: password,
            confirm_password: confirmPass
        }

        try {
            const response = await fetch(registerUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify(registerInfo)
            });

            const data = await response.json();
            console.log(data);
        }
        catch (error) {
            if (error.username) {
                setUserNameErr(error.username[0]);
            }
            if (error.password) {
                setPasswordErr(error.password[0]);
            }
            if (error.confirm_password) {
                setConfirmPassErr(error.confirm_password[0]);
            }
            console.log(error);
        }
    }

    return (
        <div className="bg-gray-200 dark:bg-gray-800 dark:text-white p-10 shadow-lg">
            <form onSubmit={handleSubmit} className="min-w-2xs sm:min-w-md mx-auto">
                <div className="mb-5 flex flex-col">
                    <label className="block mb-2.5 text-sm font-medium">Username</label>
                    <input 
                        type="text" 
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="p-2 border"
                        placeholder="Enter your username"
                    />
                </div>
                {
                    usernameErr &&
                        <p className="text-red-600">{usernameErr}</p>
                }
                <div className="mb-5 flex flex-col">
                    <label className="block mb-2.5 text-sm font-medium">First name</label>
                    <input 
                        type="text" 
                        value={firstname}
                        onChange={(e) => setFirstname(e.target.value)}
                        className="p-2 border"
                        placeholder="Enter your First name"
                    />
                </div>
                <div className="mb-5 flex flex-col">
                    <label className="block mb-2.5 text-sm font-medium">Last name</label>
                    <input 
                        type="text" 
                        value={lastname}
                        onChange={(e) => setLastname(e.target.value)}
                        className="p-2 border"
                        placeholder="Enter your Last name"
                    />
                </div>
                <div className="mb-5 flex flex-col">
                    <label className="block mb-2.5 text-sm font-medium">Email address</label>
                    <input 
                        type="text" 
                        value={emailAddress}
                        onChange={(e) => setEmailAddress(e.target.value)}
                        className="p-2 border"
                        placeholder="Enter your email address"
                    />
                </div>
                <div className="mb-5 flex flex-col">
                    <label className="block mb-2.5 text-sm font-medium">Password</label>
                    <input 
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="p-2 border" 
                        placeholder="Enter your password" 
                    />
                </div>
                {
                    passwordErr &&
                        <p className="text-red-600">{passwordErr}</p>
                }
                <div className="mb-5 flex flex-col">
                    <label className="block mb-2.5 text-sm font-medium">Confirm password</label>
                    <input 
                        type="password"
                        value={confirmPass}
                        onChange={(e) => setConfirmPass(e.target.value)}
                        className="p-2 border" 
                        placeholder="Confirm your password" 
                    />
                </div>
                {
                    confirmPassErr &&
                        <p className="text-red-600">{confirmPassErr}</p>
                }
                <button type="submit" className="mt-2 w-24 border p-2 hover:bg-black dark:hover:bg-gray-200 dark:hover:text-black hover:text-white duration-200 cursor-pointer">Register</button>
            </form>
        </div>
    )
}

export default Register;
