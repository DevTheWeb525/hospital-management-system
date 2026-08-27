import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function Prescriptions() {

    const [prescriptions, setPrescriptions] = useState([]);
    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);

    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();


    const fetchData = async () => {

        try {

            const [
                prescriptionsResponse,
                patientsResponse,
                doctorsResponse
            ] = await Promise.all([
                api.get("/prescriptions/"),
                api.get("/patients/"),
                api.get("/doctors/")
            ]);

            setPrescriptions(
                prescriptionsResponse.data
            );

            setPatients(
                patientsResponse.data
            );

            setDoctors(
                doctorsResponse.data
            );

        } catch (error) {

            console.error(
                "Failed to load prescriptions:",
                error
            );

        } finally {

            setLoading(false);
        }
    };


    useEffect(() => {
        fetchData();
    }, []);


    const getPatientName = (id) => {

        const patient = patients.find(
            (item) =>
                item.patient_id === id
        );

        return patient
            ? patient.name
            : `Patient #${id}`;
    };


    const getDoctorName = (id) => {

        const doctor = doctors.find(
            (item) =>
                item.doctor_id === id
        );

        return doctor
            ? `Dr. ${doctor.name}`
            : `Doctor #${id}`;
    };


    const deletePrescription = async (id) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this prescription?"
        );

        if (!confirmed) {
            return;
        }


        try {

            await api.delete(
                `/prescriptions/${id}`
            );

            setPrescriptions(
                prescriptions.filter(
                    (item) =>
                        item.prescription_id !== id
                )
            );

            alert(
                "Prescription deleted successfully"
            );

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.detail ||
                "Failed to delete prescription"
            );
        }
    };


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
                                Prescriptions
                            </h2>

                            <p>
                                Manage patient prescriptions
                            </p>

                        </div>


                        <button
                            className="primary-button"
                            onClick={() =>
                                navigate(
                                    "/prescriptions/add"
                                )
                            }
                        >
                            + New Prescription
                        </button>

                    </div>


                    {/* SUMMARY */}

                    <div className="emergency-summary">

                        <div className="emergency-summary-card">

                            <span>
                                Total Prescriptions
                            </span>

                            <strong>
                                {prescriptions.length}
                            </strong>

                        </div>


                        <div className="emergency-summary-card">

                            <span>
                                Patients
                            </span>

                            <strong>
                                {new Set(
                                    prescriptions.map(
                                        (item) =>
                                            item.patient_id
                                    )
                                ).size}
                            </strong>

                        </div>


                        <div className="emergency-summary-card">

                            <span>
                                Doctors
                            </span>

                            <strong>
                                {new Set(
                                    prescriptions.map(
                                        (item) =>
                                            item.doctor_id
                                    )
                                ).size}
                            </strong>

                        </div>

                    </div>


                    {/* TABLE */}

                    <div className="table-card">

                        {loading ? (

                            <div className="loading-small">
                                Loading prescriptions...
                            </div>

                        ) : prescriptions.length === 0 ? (

                            <div className="empty-state">
                                No prescriptions found.
                            </div>

                        ) : (

                            <table>

                                <thead>

                                    <tr>

                                        <th>
                                            ID
                                        </th>

                                        <th>
                                            Patient
                                        </th>

                                        <th>
                                            Doctor
                                        </th>

                                        <th>
                                            Medicine
                                        </th>

                                        <th>
                                            Dosage
                                        </th>

                                        <th>
                                            Frequency
                                        </th>

                                        <th>
                                            Duration
                                        </th>

                                        <th>
                                            Created
                                        </th>

                                        <th>
                                            Actions
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {prescriptions.map(
                                        (prescription) => (

                                            <tr
                                                key={
                                                    prescription.prescription_id
                                                }
                                            >

                                                <td>
                                                    #
                                                    {
                                                        prescription.prescription_id
                                                    }
                                                </td>


                                                <td>

                                                    <strong>
                                                        {
                                                            getPatientName(
                                                                prescription.patient_id
                                                            )
                                                        }
                                                    </strong>

                                                </td>


                                                <td>
                                                    {
                                                        getDoctorName(
                                                            prescription.doctor_id
                                                        )
                                                    }
                                                </td>


                                                <td>

                                                    <strong>
                                                        {
                                                            prescription.medicine
                                                        }
                                                    </strong>

                                                </td>


                                                <td>
                                                    {
                                                        prescription.dosage
                                                    }
                                                </td>


                                                <td>
                                                    {
                                                        prescription.frequency
                                                    }
                                                </td>


                                                <td>
                                                    {
                                                        prescription.duration
                                                    }
                                                </td>


                                                <td>
                                                    {new Date(
                                                        prescription.created_at
                                                    ).toLocaleDateString()}
                                                </td>


                                                <td>

                                                    <div className="action-buttons">

                                                        <button
                                                            className="view-button"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/prescriptions/${prescription.prescription_id}`
                                                                )
                                                            }
                                                        >
                                                            View
                                                        </button>


                                                        <button
                                                            className="edit-button"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/prescriptions/${prescription.prescription_id}/edit`
                                                                )
                                                            }
                                                        >
                                                            Edit
                                                        </button>


                                                        <button
                                                            className="delete-button"
                                                            onClick={() =>
                                                                deletePrescription(
                                                                    prescription.prescription_id
                                                                )
                                                            }
                                                        >
                                                            Delete
                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>

                                        )
                                    )}

                                </tbody>

                            </table>

                        )}

                    </div>

                </div>

            </main>

        </div>
    );
}


export default Prescriptions;