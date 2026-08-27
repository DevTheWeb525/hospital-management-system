import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function AddBill() {

    const navigate = useNavigate();

    const [patients, setPatients] = useState([]);
    const [admissions, setAdmissions] = useState([]);

    const [formData, setFormData] = useState({
        patient_id: "",
        admission_id: "",
        amount: "",
        payment_method: "",
        description: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);


    useEffect(() => {

        const fetchData = async () => {

            try {

                const [
                    patientsResponse,
                    admissionsResponse
                ] = await Promise.all([
                    api.get("/patients/"),
                    api.get("/admissions/")
                ]);

                setPatients(
                    patientsResponse.data
                );

                setAdmissions(
                    admissionsResponse.data
                );

            } catch (error) {

                console.error(
                    "Failed to load bill form:",
                    error
                );

            } finally {

                setLoading(false);
            }
        };

        fetchData();

    }, []);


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
                "/billing/",
                {
                    patient_id:
                        Number(formData.patient_id),

                    admission_id:
                        formData.admission_id
                            ? Number(
                                formData.admission_id
                            )
                            : null,

                    amount:
                        Number(formData.amount),

                    payment_method:
                        formData.payment_method ||
                        null,

                    description:
                        formData.description ||
                        null
                }
            );


            alert(
                "Bill created successfully"
            );


            navigate("/billing");

        } catch (error) {

            console.error(
                "Failed to create bill:",
                error
            );

            alert(
                error.response?.data?.detail ||
                "Failed to create bill"
            );

        } finally {

            setSaving(false);
        }
    };


    if (loading) {

        return (
            <div className="loading">
                Loading billing form...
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
                                Create Bill
                            </h2>

                            <p>
                                Create a new hospital bill
                            </p>

                        </div>

                    </div>


                    <div className="form-card">

                        <form onSubmit={handleSubmit}>

                            <div className="form-grid">


                                {/* PATIENT */}

                                <div className="form-group">

                                    <label>
                                        Patient
                                    </label>

                                    <select
                                        name="patient_id"
                                        value={
                                            formData.patient_id
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        required
                                    >

                                        <option value="">
                                            Select patient
                                        </option>

                                        {patients.map(
                                            (patient) => (

                                                <option
                                                    key={
                                                        patient.patient_id
                                                    }
                                                    value={
                                                        patient.patient_id
                                                    }
                                                >
                                                    {patient.name}
                                                    {" "}
                                                    (#
                                                    {
                                                        patient.patient_id
                                                    })
                                                </option>

                                            )
                                        )}

                                    </select>

                                </div>


                                {/* ADMISSION */}

                                <div className="form-group">

                                    <label>
                                        Admission
                                    </label>

                                    <select
                                        name="admission_id"
                                        value={
                                            formData.admission_id
                                        }
                                        onChange={
                                            handleChange
                                        }
                                    >

                                        <option value="">
                                            No admission
                                        </option>

                                        {admissions.map(
                                            (admission) => (

                                                <option
                                                    key={
                                                        admission.admission_id
                                                    }
                                                    value={
                                                        admission.admission_id
                                                    }
                                                >
                                                    Admission #
                                                    {
                                                        admission.admission_id
                                                    }
                                                    {" - "}
                                                    {
                                                        admission.status
                                                    }
                                                </option>

                                            )
                                        )}

                                    </select>

                                </div>


                                {/* AMOUNT */}

                                <div className="form-group">

                                    <label>
                                        Amount (₹)
                                    </label>

                                    <input
                                        type="number"
                                        name="amount"
                                        value={
                                            formData.amount
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        min="1"
                                        step="0.01"
                                        placeholder="Enter amount"
                                        required
                                    />

                                </div>


                                {/* PAYMENT METHOD */}

                                <div className="form-group">

                                    <label>
                                        Payment Method
                                    </label>

                                    <select
                                        name="payment_method"
                                        value={
                                            formData.payment_method
                                        }
                                        onChange={
                                            handleChange
                                        }
                                    >

                                        <option value="">
                                            Select method
                                        </option>

                                        <option value="CASH">
                                            Cash
                                        </option>

                                        <option value="UPI">
                                            UPI
                                        </option>

                                        <option value="CARD">
                                            Card
                                        </option>

                                        <option value="NET_BANKING">
                                            Net Banking
                                        </option>

                                    </select>

                                </div>


                                {/* DESCRIPTION */}

                                <div className="form-group full-width">

                                    <label>
                                        Description
                                    </label>

                                    <textarea
                                        name="description"
                                        value={
                                            formData.description
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        rows="4"
                                        placeholder="Enter bill description..."
                                    />

                                </div>

                            </div>


                            <div className="form-actions">

                                <button
                                    type="button"
                                    className="secondary-button"
                                    onClick={() =>
                                        navigate(
                                            "/billing"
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
                                        ? "Creating..."
                                        : "Create Bill"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            </main>

        </div>
    );
}


export default AddBill;