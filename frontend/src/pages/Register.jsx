import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import api from "../services/api";


function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        role: "DOCTOR"
    });

    const [loading, setLoading] = useState(false);


    const handleChange = (event) => {

        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };


    const handleSubmit = async (event) => {

        event.preventDefault();

        setLoading(true);

        try {

            // Send registration data as JSON body
            const response = await api.post(
                "/auth/register",
                {
                    username:
                        formData.username.trim(),

                    email:
                        formData.email.trim(),

                    password:
                        formData.password,

                    role:
                        formData.role
                }
            );


            console.log(
                "Registration successful:",
                response.data
            );


            alert(
                "Registration successful! Please login."
            );


            navigate("/login");


        } catch (error) {

            console.error(
                "Registration error:",
                error
            );


            const detail =
                error.response?.data?.detail;


            if (Array.isArray(detail)) {

                alert(
                    detail
                        .map(
                            (item) => item.msg
                        )
                        .join("\n")
                );

            } else {

                alert(
                    detail ||
                    "Registration failed"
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
                        Create Account
                    </h1>

                    <p>
                        Register for Hospital Management System
                    </p>

                </div>


                {/* REGISTRATION FORM */}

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


                    {/* EMAIL */}

                    <div className="form-group">

                        <label>
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={
                                formData.email
                            }
                            onChange={
                                handleChange
                            }
                            placeholder="Enter email"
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
                            minLength={6}
                            required
                        />

                    </div>


                    {/* ROLE */}

                    <div className="form-group">

                        <label>
                            Role
                        </label>

                        <select
                            name="role"
                            value={
                                formData.role
                            }
                            onChange={
                                handleChange
                            }
                            required
                        >

                            <option value="DOCTOR">
                                Doctor
                            </option>

                            <option value="RECEPTIONIST">
                                Receptionist
                            </option>

                        </select>

                    </div>


                    {/* REGISTER BUTTON */}

                    <button
                        type="submit"
                        className="primary-button auth-submit"
                        disabled={loading}
                    >

                        {loading
                            ? "Creating Account..."
                            : "Register"}

                    </button>


                </form>


                {/* LOGIN LINK */}

                <div className="auth-footer">

                    <span>
                        Already have an account?
                    </span>

                    <Link to="/login">
                        Login
                    </Link>

                </div>


            </div>

        </div>
    );
}


export default Register;