import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../services/firebase";
import "bootstrap-icons/font/bootstrap-icons.css";

function AdminSidebar() {
  const navigate = useNavigate();


  function handleFacultyClick() {
    alert("Under maintaining");
  }

  // Logout
  async function handleLogout() {
    await signOut(auth);
    navigate("/");
  }

  let adminEmail = "Admin";
  if (auth.currentUser) {
    adminEmail = auth.currentUser.email;
  }

  return (
    <div className="d-flex flex-column justify-content-between p-3" style={{ width: "220px", backgroundColor: "#f5f5f5", minHeight: "100vh" }} >
      <div>
        <Link to="/admin/home" className="d-flex align-items-center gap-2 p-2 rounded mb-2 text-decoration-none text-dark">
          <i className="bi bi-house-door"></i>
          <span>Dashboard</span>
        </Link>

        <div className="d-flex align-items-center gap-2 p-2 rounded mb-2 text-dark" style={{ cursor: "pointer" }} onClick={handleFacultyClick}>
          <i className="bi bi-building"></i>
          <span>Faculty</span>
        </div>
      </div>

      <div className="border-top pt-3">
        <p className="mb-2 small text-muted">{adminEmail}</p>

        <div className="d-flex align-items-center gap-2 text-danger" style={{ cursor: "pointer" }} onClick={handleLogout} >
          <i className="bi bi-box-arrow-right"></i>
          <span> Logout </span>
        </div>
      </div>
    </div>
  );
}

export default AdminSidebar;
