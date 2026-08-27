import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function EditPatient() {

    const { patientId } = useParams();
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

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);


    useEffect(() => {

        const fetchPatient = async () => {

            try {

                const response = await api.get(
                    `/patients/${patientId}`
                );

                const patient = response.data;

                setFormData({
                    name: patient.name || "",
                    date_of_birth:
                        patient.date_of_birth || "",
                    gender: patient.gender || "",
                    phone: patient.phone || "",
                    address: patient.address || "",
                    blood_group:
                        patient.blood_group || "",
                    doctor_id:
                        patient.doctor_id || ""
                });

            } catch (error) {

                console.error(
                    "Failed to load patient:",
                    error
                );

            } finally {

                setLoading(false);
            }
        };

        fetchPatient();

    }, [patientId]);


    const handleChange = (event) => {

        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };


    const handleSubmit = async (event) => {

        event.preventDefault();

        setSaving(true);

        try {

            await api.put(
                `/patients/${patientId}`,
                {
                    ...formData,

                    doctor_id:
                        formData.doctor_id
                            ? Number(formData.doctor_id)
                            : null
                }
            );

            alert(
                "Patient updated successfully"
            );

            navigate(
                `/patients/${patientId}`
            );

        } catch (error) {

            console.error(
                "Failed to update patient:",
                error
            );

            alert(
                error.response?.data?.detail ||
                "Failed to update patient"
            );

        } finally {

            setSaving(false);
        }
    };


    if (loading) {

        return (
            <div className="loading">
                Loading patient...
            </div>
        );
    }


    return (

        <div className="app-layout">

            <Sidebar />

            <main className="main-content">

                <Navbar />

                <div className="page-content">

                    <div className="page-header">

                        <div>
                            <h2>Edit Patient</h2>

                            <p>
                                Patient #{patientId}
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

                                        <option value="A+">A+</option>
                                        <option value="A-">A-</option>
                                        <option value="B+">B+</option>
                                        <option value="B-">B-</option>
                                        <option value="AB+">AB+</option>
                                        <option value="AB-">AB-</option>
                                        <option value="O+">O+</option>
                                        <option value="O-">O-</option>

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
                                        navigate(
                                            `/patients/${patientId}`
                                        )
                                    }
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="primary-button"
                                    disabled={saving}
                                >
                                    {saving
                                        ? "Saving..."
                                        : "Save Changes"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            </main>

        </div>
    );
}


export default EditPatient;