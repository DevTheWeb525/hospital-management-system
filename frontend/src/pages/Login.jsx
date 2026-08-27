import { useState } from "react";
import api from "../services/api";

function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (event) => {
        event.preventDefault();

        try {

            const response = await api.post(
                "/auth/login",
                {
                    username: username,
                    password: password
                }
            );

            console.log(response.data);

            localStorage.setItem(
                "access_token",
                response.data.access_token
            );

            alert("Login successful");

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.detail ||
                "Login failed"
            );
        }
    };


    return (
        <div>

            <h1>Hospital Management System</h1>

            <form onSubmit={handleLogin}>

                <div>
                    <label>Username</label>

                    <input
                        type="text"
                        value={username}
                        onChange={(event) =>
                            setUsername(event.target.value)
                        }
                    />
                </div>


                <div>
                    <label>Password</label>

                    <input
                        type="password"
                        value={password}
                        onChange={(event) =>
                            setPassword(event.target.value)
                        }
                    />
                </div>


                <button type="submit">
                    Login
                </button>

            </form>

        </div>
    );
}

export default Login;