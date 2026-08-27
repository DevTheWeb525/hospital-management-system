import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function EditPrescription() {

    const { prescriptionId } = useParams();

    const navigate = useNavigate();


    const [formData, setFormData] = useState({
        medicine: "",
        dosage: "",
        frequency: "",
        duration: "",
        instructions: ""
    });


    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);


    // =========================
    // LOAD PRESCRIPTION
    // =========================

    useEffect(() => {

        const fetchPrescription = async () => {

            try {

                const response = await api.get(
                    `/prescriptions/${prescriptionId}`
                );

                const data = response.data;


                setFormData({

                    medicine:
                        data.medicine || "",

                    dosage:
                        data.dosage || "",

                    frequency:
                        data.frequency || "",

                    duration:
                        data.duration || "",

                    instructions:
                        data.instructions || ""

                });

            } catch (error) {

                console.error(
                    "Failed to load prescription:",
                    error
                );

                alert(
                    error.response?.data?.detail ||
                    "Failed to load prescription"
                );

            } finally {

                setLoading(false);
            }
        };


        fetchPrescription();

    }, [prescriptionId]);


    // =========================
    // HANDLE CHANGE
    // =========================

    const handleChange = (event) => {

        const { name, value } = event.target;


        setFormData((previous) => ({

            ...previous,

            [name]: value

        }));
    };


    // =========================
    // UPDATE
    // =========================

    const handleSubmit = async (event) => {

        event.preventDefault();


        setSaving(true);


        try {

            await api.put(
                `/prescriptions/${prescriptionId}`,
                {

                    medicine:
                        formData.medicine.trim(),

                    dosage:
                        formData.dosage.trim(),

                    frequency:
                        formData.frequency.trim(),

                    duration:
                        formData.duration.trim(),

                    instructions:
                        formData.instructions.trim() ||
                        null

                }
            );


            alert(
                "Prescription updated successfully"
            );


            navigate(
                `/prescriptions/${prescriptionId}`
            );


        } catch (error) {

            console.error(
                "Failed to update prescription:",
                error
            );


            const message =
                error.response?.data?.detail;


            if (Array.isArray(message)) {

                alert(
                    message
                        .map(
                            (item) => item.msg
                        )
                        .join("\n")
                );

            } else {

                alert(
                    message ||
                    "Failed to update prescription"
                );
            }


        } finally {

            setSaving(false);
        }
    };


    // =========================
    // LOADING
    // =========================

    if (loading) {

        return (

            <div className="app-layout">

                <Sidebar />

                <main className="main-content">

                    <Navbar />

                    <div className="page-content">

                        <div className="loading">

                            Loading prescription...

                        </div>

                    </div>

                </main>

            </div>
        );
    }


    // =========================
    // PAGE
    // =========================

    return (

        <div className="app-layout">

            <Sidebar />

            <main className="main-content">

                <Navbar />

                <div className="page-content">


                    {/* HEADER */}

                    <div className="page-header">

                        <div>

                            <h2>
                                Edit Prescription
                            </h2>

                            <p>
                                Prescription #
                                {prescriptionId}
                            </p>

                        </div>

                    </div>


                    {/* FORM */}

                    <div className="form-card">

                        <form
                            onSubmit={
                                handleSubmit
                            }
                        >

                            <div className="form-grid">


                                {/* MEDICINE */}

                                <div className="form-group">

                                    <label>
                                        Medicine
                                    </label>

                                    <input
                                        type="text"
                                        name="medicine"
                                        value={
                                            formData.medicine
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        placeholder="e.g. Paracetamol"
                                        required
                                    />

                                </div>


                                {/* DOSAGE */}

                                <div className="form-group">

                                    <label>
                                        Dosage
                                    </label>

                                    <input
                                        type="text"
                                        name="dosage"
                                        value={
                                            formData.dosage
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        placeholder="e.g. 500 mg"
                                        required
                                    />

                                </div>


                                {/* FREQUENCY */}

                                <div className="form-group">

                                    <label>
                                        Frequency
                                    </label>

                                    <select
                                        name="frequency"
                                        value={
                                            formData.frequency
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        required
                                    >

                                        <option value="">
                                            Select frequency
                                        </option>

                                        <option value="Once daily">
                                            Once daily
                                        </option>

                                        <option value="Twice daily">
                                            Twice daily
                                        </option>

                                        <option value="Thrice daily">
                                            Thrice daily
                                        </option>

                                        <option value="Every 4 hours">
                                            Every 4 hours
                                        </option>

                                        <option value="Every 6 hours">
                                            Every 6 hours
                                        </option>

                                        <option value="Every 8 hours">
                                            Every 8 hours
                                        </option>

                                        <option value="As needed">
                                            As needed
                                        </option>

                                    </select>

                                </div>


                                {/* DURATION */}

                                <div className="form-group">

                                    <label>
                                        Duration
                                    </label>

                                    <input
                                        type="text"
                                        name="duration"
                                        value={
                                            formData.duration
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        placeholder="e.g. 5 days"
                                        required
                                    />

                                </div>


                                {/* INSTRUCTIONS */}

                                <div className="form-group full-width">

                                    <label>
                                        Instructions
                                    </label>

                                    <textarea
                                        name="instructions"
                                        value={
                                            formData.instructions
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        rows="4"
                                        placeholder="Additional instructions..."
                                    />

                                </div>

                            </div>


                            {/* ACTIONS */}

                            <div className="form-actions">

                                <button
                                    type="button"
                                    className="secondary-button"
                                    onClick={() =>
                                        navigate(
                                            `/prescriptions/${prescriptionId}`
                                        )
                                    }
                                    disabled={saving}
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


export default EditPrescription;