function Navbar() {

    const handleLogout = () => {

        localStorage.removeItem(
            "access_token"
        );

        window.location.href = "/";
    };


    return (
        <header className="navbar">

            <div>
                <h1>Hospital Dashboard</h1>
                <p>Overview of hospital operations</p>
            </div>

            <button
                className="logout-button"
                onClick={handleLogout}
            >
                Logout
            </button>

        </header>
    );
}

export default Navbar;