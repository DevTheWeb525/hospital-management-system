import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function AddPatient() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        date_of_birth: "",
        gender: "",
        phone: "",
        address: "",
        blood_group: "",
        doctor_id: ""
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
                "/patients/",
                {
                    ...formData,

                    doctor_id:
                        formData.doctor_id
                            ? Number(formData.doctor_id)
                            : null
                }
            );

            alert("Patient added successfully");

            navigate("/patients");

        } catch (error) {

            console.error(
                "Failed to add patient:",
                error
            );

            alert(
                error.response?.data?.detail ||
                "Failed to add patient"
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
                            <h2>Add Patient</h2>

                            <p>
                                Register a new patient
                            </p>
                        </div>

                    </div>


                    <div className="form-card">

                        <form onSubmit={handleSubmit}>

                            <div className="form-grid">

                                <div className="form-group">

                                    <label>
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>


                                <div className="form-group">

                                    <label>
                                        Date of Birth
                                    </label>

                                    <input
                                        type="date"
                                        name="date_of_birth"
                                        value={
                                            formData.date_of_birth
                                        }
                                        onChange={handleChange}
                                        required
                                    />

                                </div>


                                <div className="form-group">

                                    <label>
                                        Gender
                                    </label>

                                    <select
                                        name="gender"
                                        value={formData.gender}
                                        onChange={handleChange}
                                        required
                                    >

                                        <option value="">
                                            Select gender
                                        </option>

                                        <option value="MALE">
                                            Male
                                        </option>

                                        <option value="FEMALE">
                                            Female
                                        </option>

                                        <option value="OTHER">
                                            Other
                                        </option>

                                    </select>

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
                                        required
                                    />

                                </div>


                                <div className="form-group">

                                    <label>
                                        Blood Group
                                    </label>

                                    <select
                                        name="blood_group"
                                        value={
                                            formData.blood_group
                                        }
                                        onChange={handleChange}
                                    >

                                        <option value="">
                                            Select blood group
                                        </option>

                                        <option value="A+">
                                            A+
                                        </option>

                                        <option value="A-">
                                            A-
                                        </option>

                                        <option value="B+">
                                            B+
                                        </option>

                                        <option value="B-">
                                            B-
                                        </option>

                                        <option value="AB+">
                                            AB+
                                        </option>

                                        <option value="AB-">
                                            AB-
                                        </option>

                                        <option value="O+">
                                            O+
                                        </option>

                                        <option value="O-">
                                            O-
                                        </option>

                                    </select>

                                </div>


                                <div className="form-group">

                                    <label>
                                        Doctor ID
                                    </label>

                                    <input
                                        type="number"
                                        name="doctor_id"
                                        value={
                                            formData.doctor_id
                                        }
                                        onChange={handleChange}
                                    />

                                </div>


                                <div className="form-group full-width">

                                    <label>
                                        Address
                                    </label>

                                    <textarea
                                        name="address"
                                        value={
                                            formData.address
                                        }
                                        onChange={handleChange}
                                        rows="4"
                                    />

                                </div>

                            </div>


                            <div className="form-actions">

                                <button
                                    type="button"
                                    className="secondary-button"
                                    onClick={() =>
                                        navigate("/patients")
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
                                        : "Add Patient"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            </main>

        </div>
    );
}


export default AddPatient;