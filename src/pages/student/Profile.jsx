import { Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

/** Basic personal information such as education level.  */
function Profile() {
  let navigate = useNavigate();

  let profileInfo = {
    submitted: true,
    degreeLevel: "Bachelor",
    studentId: "101984",
    placeOfBirth: "Pursat",
    dateOfBirth: "01/01/2004",
  };

  let handleDone = () => {
    navigate("/student/home");
  };

  return (
    <div className="container py-4">
      <Link to="/student/home" className="text-decoration-none">
        &larr; Back
      </Link>

      <h2 className="mt-2 mb-4">Profile</h2>

      <div
        className="card"
        style={{ marginTop: "100px", borderRadius: " 20px" }}
      >
        <div className="card-body ">
          <div className="d-flex justify-content-between border-bottom py-2 ">
            <span> Status </span>
            <span>
              {" "}
              {profileInfo.submitted ? "Submitted" : "Not submitted"}{" "}
            </span>
          </div>

          <div className="d-flex justify-content-between border-bottom py-2">
            <span> Degree Level </span>
            <span> {profileInfo.degreeLevel} </span>
          </div>

          <div className="d-flex justify-content-between border-bottom py-2">
            <span> Student ID</span>
            <span> {profileInfo.studentId}</span>
          </div>

          <div className="d-flex justify-content-between border-bottom py-2">
            <span>Place of Birth</span>
            <span>{profileInfo.placeOfBirth}</span>
          </div>

          <div className="d-flex justify-content-between py-2">
            <span>Date of Birth</span>
            <span>{profileInfo.dateOfBirth}</span>
          </div>
        </div>
      </div>

      <button className="btn btn-danger w-100 mt-3" onClick={handleDone}>
        Done
      </button>
    </div>
  );
}

export default Profile;
