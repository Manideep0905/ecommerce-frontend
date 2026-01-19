import { useState } from "react";
import { API_BASE_URL } from "../util.js";

function Register() {

    const [form, setForm] = useState({
        username: "",
        first_name: "",
        last_name: "",
        email: "",
        password: "",
        confirm_password: ""
    });

    const [errors, setErrors] = useState({});
    const [successMsg, setSuccessMsg] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});
        setSuccessMsg("");

        const registerUrl = `${API_BASE_URL}/api/register`;

        try {
            const response = await fetch(registerUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify(form)
            });

            const data = await response.json();

            if (!response.ok) {
                setErrors(data);
                return;
            }

            setSuccessMsg("Registration successful");
            console.log(data.user);

        }
        catch (error) {
            setErrors({ general: "Network error!" });
        }
    }

    return (
        <div className="bg-gray-200 dark:bg-gray-800 dark:text-white p-10 shadow-lg">
            <form onSubmit={handleSubmit} className="min-w-2xs sm:min-w-md mx-auto">

                { errors.general && <p className="text-red-500">{errors.general}</p> }
                { successMsg && <p className="text-green-500">{successMsg}</p> }

                <div className="mb-5 flex flex-col">
                    <label className="block mb-2.5 text-sm font-medium">Username</label>
                    <input 
                        name="username"
                        type="text" 
                        onChange={handleChange}
                        className="p-2 border bg-transparent"
                        placeholder="Enter your username"
                    />
                </div>
                { errors.username && <p className="text-red-500">{errors.username[0]}</p> }

                <div className="mb-5 flex flex-col">
                    <label className="block mb-2.5 text-sm font-medium">First name</label>
                    <input 
                        name="first_name"
                        type="text" 
                        onChange={handleChange}
                        className="p-2 border"
                        placeholder="Enter your First name"
                    />
                </div>

                <div className="mb-5 flex flex-col">
                    <label className="block mb-2.5 text-sm font-medium">Last name</label>
                    <input 
                        name="last_name"
                        type="text" 
                        onChange={handleChange}
                        className="p-2 border"
                        placeholder="Enter your Last name"
                    />
                </div>

                <div className="mb-5 flex flex-col">
                    <label className="block mb-2.5 text-sm font-medium">Email address</label>
                    <input 
                        name="email"
                        type="text" 
                        onChange={handleChange}
                        className="p-2 border"
                        placeholder="Enter your email address"
                    />
                </div>

                <div className="mb-5 flex flex-col">
                    <label className="block mb-2.5 text-sm font-medium">Password</label>
                    <input 
                        name="password"
                        type="password"
                        onChange={handleChange}
                        className="p-2 border" 
                        placeholder="Enter your password" 
                    />
                </div>
                { errors.password && <p className="text-red-600">{errors.password[0]}</p> }

                <div className="mb-5 flex flex-col">
                    <label className="block mb-2.5 text-sm font-medium">Confirm password</label>
                    <input 
                        name="confirm_password"
                        type="password"
                        onChange={handleChange}
                        className="p-2 border" 
                        placeholder="Confirm your password" 
                    />
                </div>
                { errors.confirm_password && <p className="text-red-600">{errors.confirm_password[0]}</p> }

                <button type="submit" className="mt-2 w-24 border p-2 hover:bg-black dark:hover:bg-gray-200 dark:hover:text-black hover:text-white duration-200 cursor-pointer">Register</button>
            </form>
        </div>
    )
}

export default Register;
