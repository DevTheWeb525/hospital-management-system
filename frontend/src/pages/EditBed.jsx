import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function EditBed() {

    const { bedId } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        ward_id: "",
        bed_number: "",
        bed_type: "",
        status: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);


    useEffect(() => {

        const fetchBed = async () => {

            try {

                const response = await api.get(
                    `/beds/${bedId}`
                );

                const bed = response.data;

                setFormData({
                    ward_id: bed.ward_id || "",
                    bed_number: bed.bed_number || "",
                    bed_type: bed.bed_type || "",
                    status: bed.status || ""
                });

            } catch (error) {

                console.error(
                    "Failed to load bed:",
                    error
                );

            } finally {

                setLoading(false);
            }
        };

        fetchBed();

    }, [bedId]);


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
                `/beds/${bedId}`,
                {
                    ward_id:
                        Number(formData.ward_id),

                    bed_number:
                        formData.bed_number,

                    bed_type:
                        formData.bed_type,

                    status:
                        formData.status
                }
            );

            alert(
                "Bed updated successfully"
            );

            navigate(
                `/beds/${bedId}`
            );

        } catch (error) {

            console.error(
                "Failed to update bed:",
                error
            );

            alert(
                error.response?.data?.detail ||
                "Failed to update bed"
            );

        } finally {

            setSaving(false);
        }
    };


    if (loading) {

        return (
            <div className="loading">
                Loading bed...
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

                            <h2>Edit Bed</h2>

                            <p>
                                Bed #{bedId}
                            </p>

                        </div>

                    </div>


                    <div className="form-card">

                        <form onSubmit={handleSubmit}>

                            <div className="form-grid">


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
                                        min="1"
                                        required
                                    />

                                </div>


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
                                        required
                                    />

                                </div>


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
                                        required
                                    >

                                        <option value="">
                                            Select bed type
                                        </option>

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
                                        navigate(
                                            `/beds/${bedId}`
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


export default EditBed;