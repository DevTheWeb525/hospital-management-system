import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function EditDoctor() {

    const { doctorId } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        department_id: "",
        specialization: "",
        phone: "",
        availability_status: "AVAILABLE"
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);


    useEffect(() => {

        const fetchDoctor = async () => {

            try {

                const response = await api.get(
                    `/doctors/${doctorId}`
                );

                const doctor = response.data;

                setFormData({
                    name: doctor.name || "",
                    department_id:
                        doctor.department_id || "",
                    specialization:
                        doctor.specialization || "",
                    phone: doctor.phone || "",
                    availability_status:
                        doctor.availability_status ||
                        "AVAILABLE"
                });

            } catch (error) {

                console.error(
                    "Failed to load doctor:",
                    error
                );

            } finally {

                setLoading(false);
            }
        };

        fetchDoctor();

    }, [doctorId]);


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
                `/doctors/${doctorId}`,
                {
                    ...formData,

                    department_id:
                        formData.department_id
                            ? Number(
                                formData.department_id
                            )
                            : null
                }
            );

            alert(
                "Doctor updated successfully"
            );

            navigate(
                `/doctors/${doctorId}`
            );

        } catch (error) {

            console.error(
                "Failed to update doctor:",
                error
            );

            alert(
                error.response?.data?.detail ||
                "Failed to update doctor"
            );

        } finally {

            setSaving(false);
        }
    };


    if (loading) {

        return (
            <div className="loading">
                Loading doctor...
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

                            <h2>Edit Doctor</h2>

                            <p>
                                Doctor #{doctorId}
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
                                        value={
                                            formData.name
                                        }
                                        onChange={
                                            handleChange
                                        }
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
                                        onChange={
                                            handleChange
                                        }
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
                                        onChange={
                                            handleChange
                                        }
                                    />

                                </div>


                                <div className="form-group">

                                    <label>
                                        Phone
                                    </label>

                                    <input
                                        type="tel"
                                        name="phone"
                                        value={
                                            formData.phone
                                        }
                                        onChange={
                                            handleChange
                                        }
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
                                        onChange={
                                            handleChange
                                        }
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
                                        navigate(
                                            `/doctors/${doctorId}`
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


export default EditDoctor;