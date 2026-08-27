import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function BedDetails() {

    const { bedId } = useParams();
    const navigate = useNavigate();

    const [bed, setBed] = useState(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {

        const fetchBed = async () => {

            try {

                const response = await api.get(
                    `/beds/${bedId}`
                );

                setBed(response.data);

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


    if (loading) {

        return (
            <div className="loading">
                Loading bed...
            </div>
        );
    }


    if (!bed) {

        return (
            <div className="loading">
                Bed not found
            </div>
        );
    }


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


    return (

        <div className="app-layout">

            <Sidebar />

            <main className="main-content">

                <Navbar />

                <div className="page-content">

                    <div className="page-header">

                        <div>

                            <h2>Bed Details</h2>

                            <p>
                                Bed #{bed.bed_id}
                            </p>

                        </div>


                        <button
                            className="primary-button"
                            onClick={() =>
                                navigate(
                                    `/beds/${bed.bed_id}/edit`
                                )
                            }
                        >
                            Edit Bed
                        </button>

                    </div>


                    <div className="patient-details-card">

                        <div className="patient-profile">

                            <div className="patient-avatar">
                                B
                            </div>

                            <div>

                                <h2>
                                    Bed {bed.bed_number}
                                </h2>

                                <p>
                                    Bed ID: #{bed.bed_id}
                                </p>

                            </div>

                        </div>


                        <div className="details-grid">

                            <div className="detail-item">

                                <span>
                                    Bed Number
                                </span>

                                <strong>
                                    {bed.bed_number}
                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Ward ID
                                </span>

                                <strong>
                                    {bed.ward_id}
                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Bed Type
                                </span>

                                <strong>
                                    {bed.bed_type}
                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Status
                                </span>

                                <strong>

                                    <span
                                        className={
                                            getStatusClass(
                                                bed.status
                                            )
                                        }
                                    >
                                        {bed.status}
                                    </span>

                                </strong>

                            </div>

                        </div>


                        <button
                            className="secondary-button"
                            onClick={() =>
                                navigate("/beds")
                            }
                        >
                            ← Back to Beds
                        </button>

                    </div>

                </div>

            </main>

        </div>
    );
}


export default BedDetails;