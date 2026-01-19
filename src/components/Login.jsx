import { useState } from "react";
import { API_BASE_URL } from "../util";
import axios from "axios";

function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errorMsg, setErrorMsg] = useState("");
    const [successMsg, setSuccessMsg] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg("");
        setSuccessMsg("");

        const loginInfo = {
            username: username,
            password: password
        }

        // axios logic, alternative to fetch()
        //
        // try {
        //     const response = await axios.post(loginUrl, credentials, {
        //         headers: {
        //             'Content-Type': 'application/json'
        //         },
        //         credentials: "include"
        //     });

        //     console.log(response.data);
        // }
        // catch (error) {
        //     console.error(error);
        // }

        const loginUrl = `${API_BASE_URL}/api/login`;

        try {
            const response = await fetch(loginUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: "include",
                body: JSON.stringify(loginInfo)
            });

            const data = await response.json();

            if (!response.ok) {
                setErrorMsg(data.error || "Login failed");
                return;
            }

            setSuccessMsg(data.message);
            console.log("Logged in user: ", data.user);
        }
        catch (error) {
            setErrorMsg("Network error. Please try again");
        }
    }

    return (
        <div className="bg-gray-200 dark:bg-gray-800 dark:text-white p-10 shadow-lg">
            <form onSubmit={handleSubmit} className="min-w-2xs sm:min-w-md mx-auto">

                { errorMsg && <p className="text-red-500 mb-4">{errorMsg}</p> }
                { successMsg && <p className="text-green-500 mb-4">{successMsg}</p> }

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
                <button type="submit" className="mt-2 w-20 border p-2 hover:bg-black dark:hover:bg-gray-200 dark:hover:text-black hover:text-white duration-200 cursor-pointer">Login</button>
            </form>
        </div>
    )
}

export default Login;
