import { Link } from "react-router-dom";
import profilePic from "../../assets/images/Thyrith.png";

function ProfileSidebar() {
  
  let studentInfo = {
    firstName: "Thyrith",
    lastName: "Thiv",
    faculty: "Engineering",
    major: "Information Technology Engineering",
    studentId: "101984",
    gpa: "3.32",
    credit: "25",
  };

  return (
    <div className="card">
      <div className="card-body">
        <div className="d-flex align-items-center mb-3">
          <img src={profilePic} alt="Profile" className="rounded-circle" style={{ width: "70px", height: "70px", objectFit: "cover" }} />
          <div className="ms-3">
            <h4 className="mb-0 fw-bold">{studentInfo.firstName}</h4>
            <p className="text-muted mb-0">{studentInfo.lastName}</p>
          </div>
        </div>


        <div className="d-flex gap-2 mb-3">
          
          <Link to="/student/id-card" className="btn btn-outline-danger flex-fill" >
            {" "} Virtual ID{" "}
          </Link>

          <Link to="/student/profile" className="btn btn-outline-danger flex-fill" >
            {" "} Profile{" "}
          </Link>
        </div>

        <div className="bg-light rounded p-3 mb-3">
          <div className="fw-bold">{studentInfo.major}</div>
          <div className="text-muted">{studentInfo.faculty}</div>
        </div>

        <div className="d-flex align-items-center justify-content-around text-center">
          <div>
            <div className="fw-bold fs-5">{studentInfo.studentId}</div>
            <div className="text-muted small"> STUDENT ID </div>
          </div>

          <div className="vr"></div>

          {/* gpa */}
          <div>
            <div className="fw-bold fs-5">{studentInfo.gpa}</div>
            <div className="text-muted small">CUM-GPA</div>
          </div>

          <div className="vr"></div>

          {/* total credits */}
          <div>
            <div className="fw-bold fs-5">{studentInfo.credit}</div>
            <div className="text-muted small">CREDITS</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileSidebar;
