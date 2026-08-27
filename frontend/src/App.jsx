import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Patients from "./pages/Patients";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddPatient from "./pages/AddPatient";
import PatientDetails from "./pages/PatientDetails";
import EditPatient from "./pages/EditPatient";
import Doctors from "./pages/Doctors";
import AddDoctor from "./pages/AddDoctor";
import DoctorDetails from "./pages/DoctorDetails";
import EditDoctor from "./pages/EditDoctor";
import Appointments from "./pages/Appointments";
import AddAppointment from "./pages/AddAppointment";
import Beds from "./pages/Beds";
import AddBed from "./pages/AddBed";
import BedDetails from "./pages/BedDetails";
import EditBed from "./pages/EditBed";
import EmergencyCases from "./pages/EmergencyCases";
import AddEmergency from "./pages/AddEmergency";
import EmergencyDetails from "./pages/EmergencyDetails";
import EditEmergency from "./pages/EditEmergency";
import Admissions from "./pages/Admissions";
import AddAdmission from "./pages/AddAdmission";
import AdmissionDetails from "./pages/AdmissionDetails";
import EditAdmission from "./pages/EditAdmission";
import Billing from "./pages/Billing";
import AddBill from "./pages/AddBill";
import BillDetails from "./pages/BillDetails";
import EditBill from "./pages/EditBill";
import Prescriptions from "./pages/Prescriptions";
import AddPrescription from "./pages/AddPrescription";
import PrescriptionDetails from "./pages/PrescriptionDetails";
import EditPrescription from "./pages/EditPrescription";

function Placeholder({ name }) {

    return (
        <div style={{ padding: "40px" }}>
            <h1>{name}</h1>
            <p>This module is under development.</p>
        </div>
    );
}


function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<Login />}
                />

                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />

               <Route
                    path="/patients"
                    element={<Patients />}
                />
                <Route
                    path="/patients/add"
                    element={<AddPatient />}
                />
                <Route
                    path="/doctors/:doctorId/edit"
                    element={<EditDoctor />}
                />

                <Route
                    path="/doctors/:doctorId"
                    element={<DoctorDetails />}
                />
                <Route
                    path="/patients/:patientId/edit"
                    element={<EditPatient />}
                />
                <Route
                      path="/patients/:patientId"
                      element={<PatientDetails />}
                  />
                

                <Route
                      path="/doctors"
                      element={<Doctors />}
                  />
                  <Route
                      path="/doctors/add"
                      element={<AddDoctor />}
                  />

                <Route
                        path="/appointments"
                        element={<Appointments />}
                    />
                    <Route
                        path="/appointments/add"
                        element={<AddAppointment />}
                    />

                <Route
                        path="/beds"
                        element={<Beds />}
                    />

                <Route
                    path="/beds/add"
                    element={<AddBed />}
                />    

                <Route
                    path="/beds/:bedId/edit"
                    element={<EditBed />}
                />

                <Route
                    path="/beds/:bedId"
                    element={<BedDetails />}
                />
                <Route
                    path="/emergencies"
                    element={<EmergencyCases />}
                />

                <Route
                    path="/emergency/add"
                    element={<AddEmergency />}
                />

                <Route
                    path="/emergencies/:emergencyId/edit"
                    element={<EditEmergency />}
                />

                <Route
                    path="/emergencies/:emergencyId"
                    element={<EmergencyDetails />}
                />

                <Route
                    path="/admissions"
                    element={<Admissions />}
                />

                <Route
                    path="/admissions/add"
                    element={<AddAdmission />}
                />

                <Route
                    path="/admissions/:admissionId/edit"
                    element={<EditAdmission />}
                />

                <Route
                    path="/admissions/:admissionId"
                    element={<AdmissionDetails />}
                />
                <Route
                    path="/billing"
                    element={<Billing />}
                />

                <Route
                    path="/billing/add"
                    element={<AddBill />}
                />
                <Route
                    path="/billing/:billId/edit"
                    element={<EditBill />}
                />

                <Route
                    path="/billing/:billId"
                    element={<BillDetails />}
                />
                <Route
                    path="/prescriptions"
                    element={<Prescriptions />}
                />

                <Route
                    path="/prescriptions/add"
                    element={<AddPrescription />}
                />

                <Route
                    path="/prescriptions/:prescriptionId/edit"
                    element={<EditPrescription />}
                />

                <Route
                    path="/prescriptions/:prescriptionId"
                    element={<PrescriptionDetails />}
                />
            </Routes>

        </BrowserRouter>
    );
}

export default App;