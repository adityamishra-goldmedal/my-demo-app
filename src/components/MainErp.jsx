import { Link, useNavigate } from "react-router-dom";



function MainErp() {

    const name = localStorage.getItem("username");
    const email = localStorage.getItem("Email");
    const role = localStorage.getItem("role");
    const tokenJWT = localStorage.getItem("token");

    const navigate = useNavigate();

    if (!tokenJWT) {
        return <Link to="/default" replace />;
    }

    const handleLogout = () => {
        localStorage.clear();
        navigate("/default");
    };


    return (
        <div className="container my-4">

            {/* HEADER */}
            <div className="text-center mb-3">
                <h2 className="fw-bold">WELCOME TO {name}</h2>

                {/* Smooth scrolling message instead of <marquee> */}
                <div className="bg-primary text-white py-1 mt-2 rounded">
                    <div className="scroll-text">
                        WELCOME TO {name}
                    </div>
                </div>
            </div>

            {/* DASHBOARD TITLE */}
            <h3 className="mb-3">Dashboard</h3>

            {/* ADMIN ONLY LINK */}
            {role === "Admin" && (
                <Link className="btn btn-outline-primary mb-3" to="/Qrcodesyncprocess">
                    QR Code Sync Process
                </Link>
            )}

            {/* USER INFO BOX */}
            <div className="alert alert-info user-box">
                <div>
                    <strong>User:</strong> {name} <br />
                    <strong>Role:</strong> {role}
                </div>

                <button className="btn btn-danger logout-btn" onClick={handleLogout}>
                    Logout
                </button>
            </div>

            {/* MENU LIST */}
            <ul className="list-group mb-4">
                <li className="list-group-item">General Items</li>

                {role === "Admin" && (
                    <li className="list-group-item">Admin Reports</li>
                )}
            </ul>

            <hr />

            {/* USER DETAILS SECTION */}
            <div className="row mb-2">
                <div className="col-12">
                    <strong>Name:</strong>
                    <p>{name}</p>
                </div>
            </div>

            <div className="row mb-2">
                <div className="col-12">
                    <strong>Email:</strong>
                    <p>{email}</p>
                </div>
            </div>

            <div className="row mb-2">
                <div className="col-12">
                    <strong>Role:</strong>
                    <p>{role}</p>
                </div>
            </div>

            <div className="row mb-4">
                <div className="col-12">
                    <strong>Token:</strong>
                    <p className="small text-break">{tokenJWT}</p>
                </div>
            </div>
        </div>
    );
}



export default MainErp;