import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function Beds() {

    const [beds, setBeds] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();


    const fetchBeds = async () => {

        try {

            const response = await api.get(
                "/beds/"
            );

            setBeds(response.data);

        } catch (error) {

            console.error(
                "Failed to load beds:",
                error
            );

        } finally {

            setLoading(false);
        }
    };


    useEffect(() => {
        fetchBeds();
    }, []);


    const getStatusClass = (status) => {

        switch (status) {

            case "AVAILABLE":
                return "bed-available";

            case "OCCUPIED":
                return "bed-occupied";

            case "RESERVED":
                return "bed-reserved";

            case "MAINTENANCE":
                return "bed-maintenance";

            default:
                return "bed-default";
        }
    };


    const getStatusCount = (status) => {

        return beds.filter(
            (bed) =>
                bed.status === status
        ).length;
    };


    const handleDelete = async (bedId) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this bed?"
        );

        if (!confirmed) {
            return;
        }

        try {

            await api.delete(
                `/beds/${bedId}`
            );

            setBeds(
                beds.filter(
                    (bed) =>
                        bed.bed_id !== bedId
                )
            );

            alert(
                "Bed deleted successfully"
            );

        } catch (error) {

            console.error(
                "Failed to delete bed:",
                error
            );

            alert(
                error.response?.data?.detail ||
                "Unable to delete bed"
            );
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

                            <h2>Bed Management</h2>

                            <p>
                                Monitor and manage hospital beds
                            </p>

                        </div>

                        <button
                            className="primary-button"
                            onClick={() =>
                                navigate("/beds/add")
                            }
                        >
                            + Add Bed
                        </button>

                    </div>


                    {/* BED SUMMARY */}

                    <div className="bed-summary">

                        <div className="bed-summary-card">

                            <span>
                                Total Beds
                            </span>

                            <strong>
                                {beds.length}
                            </strong>

                        </div>


                        <div className="bed-summary-card">

                            <span>
                                Available
                            </span>

                            <strong>
                                {getStatusCount(
                                    "AVAILABLE"
                                )}
                            </strong>

                        </div>


                        <div className="bed-summary-card">

                            <span>
                                Occupied
                            </span>

                            <strong>
                                {getStatusCount(
                                    "OCCUPIED"
                                )}
                            </strong>

                        </div>


                        <div className="bed-summary-card">

                            <span>
                                Reserved
                            </span>

                            <strong>
                                {getStatusCount(
                                    "RESERVED"
                                )}
                            </strong>

                        </div>


                        <div className="bed-summary-card">

                            <span>
                                Maintenance
                            </span>

                            <strong>
                                {getStatusCount(
                                    "MAINTENANCE"
                                )}
                            </strong>

                        </div>

                    </div>


                    {/* BED LIST */}

                    <div className="beds-section">

                        {loading ? (

                            <div className="loading-small">
                                Loading beds...
                            </div>

                        ) : beds.length === 0 ? (

                            <div className="empty-state">
                                No beds found.
                            </div>

                        ) : (

                            <div className="beds-grid">

                                {beds.map(
                                    (bed) => (

                                        <div
                                            className="bed-card"
                                            key={
                                                bed.bed_id
                                            }
                                        >

                                            <div className="bed-card-header">

                                                <div>

                                                    <h3>
                                                        Bed{" "}
                                                        {
                                                            bed.bed_number
                                                        }
                                                    </h3>

                                                    <p>
                                                        Ward ID:{" "}
                                                        {
                                                            bed.ward_id
                                                        }
                                                    </p>

                                                </div>


                                                <span
                                                    className={
                                                        getStatusClass(
                                                            bed.status
                                                        )
                                                    }
                                                >
                                                    {
                                                        bed.status
                                                    }
                                                </span>

                                            </div>


                                            <div className="bed-info">

                                                <div>

                                                    <span>
                                                        Bed ID
                                                    </span>

                                                    <strong>
                                                        #
                                                        {
                                                            bed.bed_id
                                                        }
                                                    </strong>

                                                </div>


                                                <div>

                                                    <span>
                                                        Bed Type
                                                    </span>

                                                    <strong>
                                                        {
                                                            bed.bed_type
                                                        }
                                                    </strong>

                                                </div>

                                            </div>


                                            <div className="bed-actions">

                                                <button
                                                    className="view-button"
                                                    onClick={() =>
                                                        navigate(
                                                            `/beds/${bed.bed_id}`
                                                        )
                                                    }
                                                >
                                                    View
                                                </button>


                                                <button
                                                    className="edit-button"
                                                    onClick={() =>
                                                        navigate(
                                                            `/beds/${bed.bed_id}/edit`
                                                        )
                                                    }
                                                >
                                                    Edit
                                                </button>


                                                <button
                                                    className="delete-button"
                                                    onClick={() =>
                                                        handleDelete(
                                                            bed.bed_id
                                                        )
                                                    }
                                                >
                                                    Delete
                                                </button>

                                            </div>

                                        </div>

                                    )
                                )}

                            </div>

                        )}

                    </div>

                </div>

            </main>

        </div>
    );
}


export default Beds;