function Navbar() {

    const handleLogout = () => {

    localStorage.removeItem(
        "access_token"
    );

    localStorage.removeItem(
        "user"
    );

    window.location.href =
        "/login";
    };


    return (
        <header className="navbar">

            <div>
                <h1>Hospital Dashboard</h1>
                <p>Overview of hospital operations</p>
            </div>


            <button
                onClick={handleLogout}
                className="logout-button"
            >
                Logout
            </button>

        </header>
    );
}

export default Navbar;