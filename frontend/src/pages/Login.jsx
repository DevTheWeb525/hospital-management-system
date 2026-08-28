import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import api from "../services/api";


function Login() {

    const navigate = useNavigate();


    const [formData, setFormData] = useState({

        username: "",
        password: ""

    });


    const [loading, setLoading] =
        useState(false);


    const handleChange = (event) => {

        const {
            name,
            value
        } = event.target;


        setFormData((previous) => ({

            ...previous,

            [name]: value

        }));
    };


    const handleSubmit = async (event) => {

        event.preventDefault();


        setLoading(true);


        try {

            const response = await api.post(

                "/auth/login",

                {

                    username:
                        formData.username.trim(),

                    password:
                        formData.password

                }

            );


            const data =
                response.data;


            localStorage.setItem(

                "access_token",

                data.access_token

            );


            navigate("/dashboard");


        } catch (error) {

            console.error(
                "Login failed:",
                error
            );


            const detail =
                error.response?.data?.detail;


            if (Array.isArray(detail)) {

                alert(

                    detail
                        .map(
                            (item) =>
                                item.msg
                        )
                        .join("\n")

                );

            } else {

                alert(

                    detail ||
                    "Invalid username or password"

                );
            }


        } finally {

            setLoading(false);
        }
    };


    return (

        <div className="auth-page">

            <div className="auth-card">


                {/* HEADER */}

                <div className="auth-header">

                    <h1>
                        Hospital Management
                    </h1>

                    <p>
                        Sign in to your account
                    </p>

                </div>


                {/* FORM */}

                <form
                    onSubmit={handleSubmit}
                    className="auth-form"
                >


                    {/* USERNAME */}

                    <div className="form-group">

                        <label>
                            Username
                        </label>

                        <input
                            type="text"
                            name="username"
                            value={
                                formData.username
                            }
                            onChange={
                                handleChange
                            }
                            placeholder="Enter username"
                            required
                        />

                    </div>


                    {/* PASSWORD */}

                    <div className="form-group">

                        <label>
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={
                                formData.password
                            }
                            onChange={
                                handleChange
                            }
                            placeholder="Enter password"
                            required
                        />

                    </div>


                    {/* LOGIN */}

                    <button
                        type="submit"
                        className="primary-button auth-submit"
                        disabled={loading}
                    >

                        {loading
                            ? "Signing in..."
                            : "Login"}

                    </button>


                </form>


                {/* REGISTER */}

                <div className="auth-footer">

                    <span>
                        Don't have an account?
                    </span>

                    <Link to="/register">
                        Register
                    </Link>

                </div>


            </div>

        </div>
    );
}


export default Login;