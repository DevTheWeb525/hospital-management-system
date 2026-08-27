import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function DoctorDetails() {

    const { doctorId } = useParams();
    const navigate = useNavigate();

    const [doctor, setDoctor] = useState(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {

        const fetchDoctor = async () => {

            try {

                const response = await api.get(
                    `/doctors/${doctorId}`
                );

                setDoctor(response.data);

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


    if (loading) {
        return (
            <div className="loading">
                Loading doctor...
            </div>
        );
    }


    if (!doctor) {
        return (
            <div className="loading">
                Doctor not found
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

                            <h2>Doctor Details</h2>

                            <p>
                                Doctor #{doctor.doctor_id}
                            </p>

                        </div>

                        <button
                            className="primary-button"
                            onClick={() =>
                                navigate(
                                    `/doctors/${doctor.doctor_id}/edit`
                                )
                            }
                        >
                            Edit Doctor
                        </button>

                    </div>


                    <div className="patient-details-card">

                        <div className="patient-profile">

                            <div className="patient-avatar">
                                {doctor.name
                                    ?.charAt(0)
                                    .toUpperCase()}
                            </div>

                            <div>

                                <h2>
                                    Dr. {doctor.name}
                                </h2>

                                <p>
                                    Doctor ID: #
                                    {doctor.doctor_id}
                                </p>

                            </div>

                        </div>


                        <div className="details-grid">

                            <div className="detail-item">

                                <span>
                                    Department ID
                                </span>

                                <strong>
                                    {doctor.department_id ||
                                        "Not assigned"}
                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Specialization
                                </span>

                                <strong>
                                    {doctor.specialization ||
                                        "N/A"}
                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Phone
                                </span>

                                <strong>
                                    {doctor.phone || "N/A"}
                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Availability
                                </span>

                                <strong>
                                    {doctor.availability_status ||
                                        "N/A"}
                                </strong>

                            </div>

                        </div>


                        <button
                            className="secondary-button"
                            onClick={() =>
                                navigate("/doctors")
                            }
                        >
                            ← Back to Doctors
                        </button>

                    </div>

                </div>

            </main>

        </div>
    );
}


export default DoctorDetails;