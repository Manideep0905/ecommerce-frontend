import { useState } from "react";
import { API_BASE_URL } from "../util";
import axios from "axios";

function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const loginUrl = `${API_BASE_URL}/api/login`;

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
            console.log(data);
        }
        catch (error) {
            setErrorMsg(error);
            console.log(error);
        }
    }

    return (
        <div className="bg-gray-200 dark:bg-gray-800 dark:text-white p-10 shadow-lg">
            <form onSubmit={handleSubmit} className="min-w-2xs sm:min-w-md mx-auto">
                {
                    /*
                    errorMsg &&
                        <div>
                            <p className="text-red-500">{errorMsg}</p>
                        </div>
                    */
                }
                <div className="mb-5 flex flex-col">
                    <label className="block mb-2.5 text-sm font-medium">Username</label>
                        <input 
                            type="text" 
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="p-2 border"
                            placeholder="Enter your username"
                            required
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
                            required
                        />
                </div>
                <button type="submit" className="mt-2 w-20 border p-2 hover:bg-black dark:hover:bg-gray-200 dark:hover:text-black hover:text-white duration-200 cursor-pointer">Login</button>
            </form>
        </div>
    )
}

export default Login;
