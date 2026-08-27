import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function EditEmergency() {

    const { emergencyId } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        patient_id: "",
        doctor_id: "",
        bed_id: "",
        priority: "",
        description: "",
        status: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);


    useEffect(() => {

        const fetchEmergency = async () => {

            try {

                const response = await api.get(
                    `/emergencies/${emergencyId}`
                );

                const emergency =
                    response.data;

                setFormData({
                    patient_id:
                        emergency.patient_id,

                    doctor_id:
                        emergency.doctor_id,

                    bed_id:
                        emergency.bed_id,

                    priority:
                        emergency.priority,

                    description:
                        emergency.description || "",

                    status:
                        emergency.status
                });

            } catch (error) {

                console.error(
                    "Failed to load emergency:",
                    error
                );

            } finally {

                setLoading(false);
            }
        };

        fetchEmergency();

    }, [emergencyId]);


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
                `/emergencies/${emergencyId}`,
                {
                    patient_id:
                        Number(formData.patient_id),

                    doctor_id:
                        Number(formData.doctor_id),

                    bed_id:
                        Number(formData.bed_id),

                    priority:
                        formData.priority,

                    description:
                        formData.description,

                    status:
                        formData.status
                }
            );

            alert(
                "Emergency updated successfully"
            );

            navigate(
                `/emergencies/${emergencyId}`
            );

        } catch (error) {

            console.error(
                "Failed to update emergency:",
                error
            );

            alert(
                error.response?.data?.detail ||
                "Failed to update emergency"
            );

        } finally {

            setSaving(false);
        }
    };


    if (loading) {

        return (
            <div className="loading">
                Loading emergency...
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

                            <h2>
                                Edit Emergency
                            </h2>

                            <p>
                                Emergency #{emergencyId}
                            </p>

                        </div>

                    </div>


                    <div className="form-card">

                        <form onSubmit={handleSubmit}>

                            <div className="form-grid">


                                <div className="form-group">

                                    <label>
                                        Patient ID
                                    </label>

                                    <input
                                        type="number"
                                        name="patient_id"
                                        value={
                                            formData.patient_id
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        required
                                    />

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
                                        onChange={
                                            handleChange
                                        }
                                        required
                                    />

                                </div>


                                <div className="form-group">

                                    <label>
                                        Bed ID
                                    </label>

                                    <input
                                        type="number"
                                        name="bed_id"
                                        value={
                                            formData.bed_id
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        required
                                    />

                                </div>


                                <div className="form-group">

                                    <label>
                                        Priority
                                    </label>

                                    <select
                                        name="priority"
                                        value={
                                            formData.priority
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        required
                                    >

                                        <option value="CRITICAL">
                                            Critical
                                        </option>

                                        <option value="HIGH">
                                            High
                                        </option>

                                        <option value="MEDIUM">
                                            Medium
                                        </option>

                                        <option value="LOW">
                                            Low
                                        </option>

                                    </select>

                                </div>


                                <div className="form-group">

                                    <label>
                                        Status
                                    </label>

                                    <select
                                        name="status"
                                        value={
                                            formData.status
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        required
                                    >

                                        <option value="ACTIVE">
                                            Active
                                        </option>

                                        <option value="RESOLVED">
                                            Resolved
                                        </option>

                                    </select>

                                </div>


                                <div className="form-group full-width">

                                    <label>
                                        Description
                                    </label>

                                    <textarea
                                        name="description"
                                        value={
                                            formData.description
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        rows="5"
                                        required
                                    />

                                </div>

                            </div>


                            <div className="form-actions">

                                <button
                                    type="button"
                                    className="secondary-button"
                                    onClick={() =>
                                        navigate(
                                            `/emergencies/${emergencyId}`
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


export default EditEmergency;