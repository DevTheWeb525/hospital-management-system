import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function Doctors() {

    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const navigate = useNavigate();


    const fetchDoctors = async () => {

        try {

            const response = await api.get(
                "/doctors/"
            );

            setDoctors(response.data);

        } catch (error) {

            console.error(
                "Failed to load doctors:",
                error
            );

        } finally {

            setLoading(false);
        }
    };


    useEffect(() => {
        fetchDoctors();
    }, []);


    const handleDelete = async (doctorId) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this doctor?"
        );

        if (!confirmed) {
            return;
        }

        try {

            await api.delete(
                `/doctors/${doctorId}`
            );

            setDoctors(
                doctors.filter(
                    (doctor) =>
                        doctor.doctor_id !== doctorId
                )
            );

        } catch (error) {

            console.error(
                "Failed to delete doctor:",
                error
            );

            alert(
                error.response?.data?.detail ||
                "Unable to delete doctor"
            );
        }
    };


    const filteredDoctors = doctors.filter(
        (doctor) =>
            doctor.name
                ?.toLowerCase()
                .includes(search.toLowerCase()) ||
            String(doctor.doctor_id)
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

                            <h2>Doctors</h2>

                            <p>
                                Manage hospital doctors
                            </p>

                        </div>

                        <button
                            className="primary-button"
                            onClick={() =>
                                navigate("/doctors/add")
                            }
                        >
                            + Add Doctor
                        </button>

                    </div>


                    <div className="search-container">

                        <input
                            type="text"
                            placeholder="Search doctors..."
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
                                Loading doctors...
                            </div>

                        ) : filteredDoctors.length === 0 ? (

                            <div className="empty-state">
                                No doctors found.
                            </div>

                        ) : (

                            <table>

                                <thead>

                                    <tr>

                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Department</th>
                                        <th>Availability</th>
                                        <th>Actions</th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {filteredDoctors.map(
                                        (doctor) => (

                                            <tr
                                                key={
                                                    doctor.doctor_id
                                                }
                                            >

                                                <td>
                                                    #
                                                    {
                                                        doctor.doctor_id
                                                    }
                                                </td>

                                                <td>
                                                    <strong>
                                                        Dr.{" "}
                                                        {
                                                            doctor.name
                                                        }
                                                    </strong>
                                                </td>

                                                <td>
                                                    {
                                                        doctor.department_id ||
                                                        "Not assigned"
                                                    }
                                                </td>

                                                <td>

                                                    <span
                                                        className={
                                                            doctor.availability_status ===
                                                            "AVAILABLE"
                                                                ? "status-available"
                                                                : "status-unavailable"
                                                        }
                                                    >
                                                        {
                                                            doctor.availability_status ||
                                                            "UNKNOWN"
                                                        }
                                                    </span>

                                                </td>

                                                <td>

                                                    <div className="action-buttons">

                                                        <button
                                                            className="view-button"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/doctors/${doctor.doctor_id}`
                                                                )
                                                            }
                                                        >
                                                            View
                                                        </button>
                                                    

                                                        <button
                                                            className="edit-button"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/doctors/${doctor.doctor_id}/edit`
                                                                )
                                                            }
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            className="delete-button"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    doctor.doctor_id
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


export default Doctors;