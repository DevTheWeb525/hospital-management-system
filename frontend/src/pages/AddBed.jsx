import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function AddBed() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        ward_id: "",
        bed_number: "",
        bed_type: "GENERAL",
        status: "AVAILABLE"
    });

    const [saving, setSaving] = useState(false);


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

            await api.post(
                "/beds/",
                {
                    ward_id: Number(
                        formData.ward_id
                    ),

                    bed_number:
                        formData.bed_number,

                    bed_type:
                        formData.bed_type,

                    status:
                        formData.status
                }
            );

            alert(
                "Bed added successfully"
            );

            navigate("/beds");

        } catch (error) {

            console.error(
                "Failed to add bed:",
                error
            );

            alert(
                error.response?.data?.detail ||
                "Failed to add bed"
            );

        } finally {

            setSaving(false);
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

                            <h2>Add Bed</h2>

                            <p>
                                Add a new hospital bed
                            </p>

                        </div>

                    </div>


                    <div className="form-card">

                        <form onSubmit={handleSubmit}>

                            <div className="form-grid">


                                {/* Ward */}

                                <div className="form-group">

                                    <label>
                                        Ward ID
                                    </label>

                                    <input
                                        type="number"
                                        name="ward_id"
                                        value={
                                            formData.ward_id
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        placeholder="Enter ward ID"
                                        min="1"
                                        required
                                    />

                                </div>


                                {/* Bed Number */}

                                <div className="form-group">

                                    <label>
                                        Bed Number
                                    </label>

                                    <input
                                        type="text"
                                        name="bed_number"
                                        value={
                                            formData.bed_number
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        placeholder="e.g. ICU-03"
                                        required
                                    />

                                </div>


                                {/* Bed Type */}

                                <div className="form-group">

                                    <label>
                                        Bed Type
                                    </label>

                                    <select
                                        name="bed_type"
                                        value={
                                            formData.bed_type
                                        }
                                        onChange={
                                            handleChange
                                        }
                                    >

                                        <option value="GENERAL">
                                            General
                                        </option>

                                        <option value="ICU">
                                            ICU
                                        </option>

                                        <option value="PRIVATE">
                                            Private
                                        </option>

                                        <option value="SEMI_PRIVATE">
                                            Semi Private
                                        </option>

                                    </select>

                                </div>


                                {/* Status */}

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
                                    >

                                        <option value="AVAILABLE">
                                            Available
                                        </option>

                                        <option value="OCCUPIED">
                                            Occupied
                                        </option>

                                        <option value="RESERVED">
                                            Reserved
                                        </option>

                                        <option value="MAINTENANCE">
                                            Maintenance
                                        </option>

                                    </select>

                                </div>

                            </div>


                            <div className="form-actions">

                                <button
                                    type="button"
                                    className="secondary-button"
                                    onClick={() =>
                                        navigate("/beds")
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
                                        : "Add Bed"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            </main>

        </div>
    );
}


export default AddBed;