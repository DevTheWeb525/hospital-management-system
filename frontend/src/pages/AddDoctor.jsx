import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function AddDoctor() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        department_id: "",
        specialization: "",
        phone: "",
        availability_status: "AVAILABLE"
    });

    const [loading, setLoading] = useState(false);


    const handleChange = (event) => {

        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };


    const handleSubmit = async (event) => {

        event.preventDefault();

        setLoading(true);

        try {

            await api.post(
                "/doctors/",
                {
                    ...formData,

                    department_id:
                        formData.department_id
                            ? Number(formData.department_id)
                            : null
                }
            );

            alert("Doctor added successfully");

            navigate("/doctors");

        } catch (error) {

            console.error(
                "Failed to add doctor:",
                error
            );

            alert(
                error.response?.data?.detail ||
                "Failed to add doctor"
            );

        } finally {

            setLoading(false);
        }
    };


    return (

        <div className="app-layout">

            <Sidebar />

            <main className="main-content">

                <Navbar />

                <div className="page-content">

                    <div className="page-header">

                        <div>

                            <h2>Add Doctor</h2>

                            <p>
                                Register a new doctor
                            </p>

                        </div>

                    </div>


                    <div className="form-card">

                        <form onSubmit={handleSubmit}>

                            <div className="form-grid">

                                <div className="form-group">

                                    <label>
                                        Doctor Name
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter doctor name"
                                        required
                                    />

                                </div>


                                <div className="form-group">

                                    <label>
                                        Department ID
                                    </label>

                                    <input
                                        type="number"
                                        name="department_id"
                                        value={
                                            formData.department_id
                                        }
                                        onChange={handleChange}
                                        placeholder="Enter department ID"
                                    />

                                </div>


                                <div className="form-group">

                                    <label>
                                        Specialization
                                    </label>

                                    <input
                                        type="text"
                                        name="specialization"
                                        value={
                                            formData.specialization
                                        }
                                        onChange={handleChange}
                                        placeholder="e.g. Cardiology"
                                    />

                                </div>


                                <div className="form-group">

                                    <label>
                                        Phone
                                    </label>

                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Enter phone number"
                                    />

                                </div>


                                <div className="form-group">

                                    <label>
                                        Availability Status
                                    </label>

                                    <select
                                        name="availability_status"
                                        value={
                                            formData.availability_status
                                        }
                                        onChange={handleChange}
                                    >

                                        <option value="AVAILABLE">
                                            Available
                                        </option>

                                        <option value="BUSY">
                                            Busy
                                        </option>

                                        <option value="OFF_DUTY">
                                            Off Duty
                                        </option>

                                    </select>

                                </div>

                            </div>


                            <div className="form-actions">

                                <button
                                    type="button"
                                    className="secondary-button"
                                    onClick={() =>
                                        navigate("/doctors")
                                    }
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="primary-button"
                                    disabled={loading}
                                >
                                    {loading
                                        ? "Saving..."
                                        : "Add Doctor"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            </main>

        </div>
    );
}


export default AddDoctor;