import { NavLink } from "react-router-dom";

function Sidebar() {

    return (
        <aside className="sidebar">

            <div className="sidebar-logo">
                <h2>HMS</h2>
                <span>Hospital Management</span>
            </div>

            <nav className="sidebar-nav">

                <NavLink to="/dashboard">
                    Dashboard
                </NavLink>

                <NavLink to="/patients">
                    Patients
                </NavLink>

                <NavLink to="/doctors">
                    Doctors
                </NavLink>

                <NavLink to="/appointments">
                    Appointments
                </NavLink>

                <NavLink to="/beds">
                    Beds
                </NavLink>

                <NavLink to="/emergencies">
                    Emergency
                </NavLink>
                <NavLink to="/admissions">
                    Admissions
                </NavLink>
                <NavLink to="/billing">
                    Billing
                </NavLink>
                <NavLink to="/prescriptions">
                    Prescriptions
                </NavLink>

            </nav>

        </aside>
    );
}

export default Sidebar;