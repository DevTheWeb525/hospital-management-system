import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function BillDetails() {

    const { billId } = useParams();
    const navigate = useNavigate();

    const [bill, setBill] = useState(null);
    const [patients, setPatients] = useState([]);

    const [loading, setLoading] = useState(true);


    useEffect(() => {

        const fetchData = async () => {

            try {

                const [
                    billResponse,
                    patientsResponse
                ] = await Promise.all([
                    api.get(`/billing/${billId}`),
                    api.get("/patients/")
                ]);

                setBill(
                    billResponse.data
                );

                setPatients(
                    patientsResponse.data
                );

            } catch (error) {

                console.error(
                    "Failed to load bill:",
                    error
                );

            } finally {

                setLoading(false);
            }
        };

        fetchData();

    }, [billId]);


    const getPatientName = (patientId) => {

        const patient = patients.find(
            (item) =>
                item.patient_id === patientId
        );

        return patient
            ? patient.name
            : `Patient #${patientId}`;
    };


    const markAsPaid = async () => {

        const confirmed = window.confirm(
            "Mark this bill as PAID?"
        );

        if (!confirmed) {
            return;
        }


        try {

            const response = await api.put(
                `/billing/${billId}`,
                {
                    payment_status: "PAID"
                }
            );

            setBill(
                response.data
            );

            alert(
                "Payment recorded successfully"
            );

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.detail ||
                "Failed to update payment"
            );
        }
    };


    const deleteBill = async () => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this bill?"
        );

        if (!confirmed) {
            return;
        }


        try {

            await api.delete(
                `/billing/${billId}`
            );

            alert(
                "Bill deleted successfully"
            );

            navigate("/billing");

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.detail ||
                "Failed to delete bill"
            );
        }
    };


    if (loading) {

        return (
            <div className="loading">
                Loading bill...
            </div>
        );
    }


    if (!bill) {

        return (
            <div className="loading">
                Bill not found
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
                                Bill Details
                            </h2>

                            <p>
                                Bill #{bill.bill_id}
                            </p>

                        </div>


                        <div className="action-buttons">

                            <button
                                className="edit-button"
                                onClick={() =>
                                    navigate(
                                        `/billing/${bill.bill_id}/edit`
                                    )
                                }
                            >
                                Edit
                            </button>


                            {bill.payment_status ===
                                "PENDING" && (

                                <button
                                    className="complete-button"
                                    onClick={
                                        markAsPaid
                                    }
                                >
                                    Mark Paid
                                </button>

                            )}


                            <button
                                className="delete-button"
                                onClick={
                                    deleteBill
                                }
                            >
                                Delete
                            </button>

                        </div>

                    </div>


                    <div className="patient-details-card">


                        <div className="patient-profile">

                            <div className="patient-avatar">
                                ₹
                            </div>

                            <div>

                                <h2>
                                    ₹
                                    {Number(
                                        bill.amount
                                    ).toFixed(2)}
                                </h2>

                                <p>
                                    Bill #
                                    {bill.bill_id}
                                </p>

                            </div>

                        </div>


                        <div className="details-grid">


                            <div className="detail-item">

                                <span>
                                    Patient
                                </span>

                                <strong>
                                    {
                                        getPatientName(
                                            bill.patient_id
                                        )
                                    }
                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Admission
                                </span>

                                <strong>
                                    {bill.admission_id
                                        ? `#${bill.admission_id}`
                                        : "Not linked"}
                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Amount
                                </span>

                                <strong>
                                    ₹
                                    {Number(
                                        bill.amount
                                    ).toFixed(2)}
                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Payment Status
                                </span>

                                <strong>
                                    {bill.payment_status}
                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Payment Method
                                </span>

                                <strong>
                                    {
                                        bill.payment_method ||
                                        "Not specified"
                                    }
                                </strong>

                            </div>


                            <div className="detail-item">

                                <span>
                                    Created
                                </span>

                                <strong>
                                    {new Date(
                                        bill.created_at
                                    ).toLocaleString()}
                                </strong>

                            </div>


                            <div className="detail-item full-width">

                                <span>
                                    Description
                                </span>

                                <strong>
                                    {
                                        bill.description ||
                                        "No description"
                                    }
                                </strong>

                            </div>

                        </div>


                        <button
                            className="secondary-button"
                            onClick={() =>
                                navigate(
                                    "/billing"
                                )
                            }
                        >
                            ← Back to Billing
                        </button>

                    </div>

                </div>

            </main>

        </div>
    );
}


export default BillDetails;