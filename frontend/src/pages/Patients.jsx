import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function Patients() {

    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const navigate = useNavigate();


    const fetchPatients = async () => {

        try {

            const response = await api.get(
                "/patients/"
            );

            setPatients(response.data);

        } catch (error) {

            console.error(
                "Failed to load patients:",
                error
            );

        } finally {

            setLoading(false);
        }
    };


    useEffect(() => {
        fetchPatients();
    }, []);


    const handleDelete = async (patientId) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this patient?"
        );

        if (!confirmed) {
            return;
        }

        try {

            await api.delete(
                `/patients/${patientId}`
            );

            setPatients(
                patients.filter(
                    (patient) =>
                        patient.patient_id !== patientId
                )
            );

        } catch (error) {

            console.error(
                "Failed to delete patient:",
                error
            );

            alert(
                error.response?.data?.detail ||
                "Unable to delete patient"
            );
        }
    };


    const filteredPatients = patients.filter(
        (patient) =>
            patient.name
                ?.toLowerCase()
                .includes(search.toLowerCase()) ||
            String(patient.patient_id)
                .includes(search)
    );


    return (

        <div className="app-layout">

            <Sidebar />

            <main className="main-content">

                <Navbar />

                <div className="page-content">

                    <div className="page-header">

                        <div>
                            <h2>Patients</h2>

                            <p>
                                Manage registered patients
                            </p>
                        </div>

                        <button
                            className="primary-button"
                            onClick={() =>
                                navigate("/patients/add")
                            }
                        >
                            + Add Patient
                        </button>

                    </div>


                    <div className="search-container">

                        <input
                            type="text"
                            placeholder="Search patients..."
                            value={search}
                            onChange={(event) =>
                                setSearch(
                                    event.target.value
                                )
                            }
                        />

                    </div>


                    <div className="table-card">

                        {loading ? (

                            <div className="loading-small">
                                Loading patients...
                            </div>

                        ) : filteredPatients.length === 0 ? (

                            <div className="empty-state">
                                No patients found.
                            </div>

                        ) : (

                            <table>

                                <thead>

                                    <tr>

                                        <th>ID</th>

                                        <th>Name</th>

                                        <th>Gender</th>

                                        <th>Phone</th>

                                        <th>Blood Group</th>

                                        <th>Doctor</th>

                                        <th>Actions</th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {filteredPatients.map(
                                        (patient) => (

                                            <tr
                                                key={
                                                    patient.patient_id
                                                }
                                            >

                                                <td>
                                                    #
                                                    {
                                                        patient.patient_id
                                                    }
                                                </td>

                                                <td>
                                                    <strong>
                                                        {
                                                            patient.name
                                                        }
                                                    </strong>
                                                </td>

                                                <td>
                                                    {
                                                        patient.gender
                                                    }
                                                </td>

                                                <td>
                                                    {
                                                        patient.phone
                                                    }
                                                </td>

                                                <td>
                                                    {
                                                        patient.blood_group
                                                    }
                                                </td>

                                                <td>
                                                    {
                                                        patient.doctor_id ||
                                                        "Not assigned"
                                                    }
                                                </td>

                                                <td>

                                                    <div className="action-buttons">

                                                        <button
                                                            className="view-button"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/patients/${patient.patient_id}`
                                                                )
                                                            }
                                                        >
                                                            View
                                                        </button>

                                                        <button
                                                            className="edit-button"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/patients/${patient.patient_id}/edit`
                                                                )
                                                            }
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            className="delete-button"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    patient.patient_id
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


export default Patients;