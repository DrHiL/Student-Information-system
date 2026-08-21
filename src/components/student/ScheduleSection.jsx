import { Link } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";

function ScheduleSection() {
  //this class consists of 2 components including Class and Examination
  return (
    <div className="mt-4">
      <p className="text-muted text-uppercase small mb-2">Schedule 1/2026</p>

      <div className="bg-light rounded-4 p-2">

        <Link to="/student/class-schedule" className="d-flex align-items-center justify-content-between p-2 text-decoration-none text-dark" >
          <div className="d-flex align-items-center">
            <div className="d-flex align-items-center justify-content-center rounded-3 me-3" style={{ width: "36px", height: "36px", backgroundColor: "#3a3a4a" }} >
              <i className="bi bi-calendar-week text-white"></i>
            </div>
            <span>Class</span>
          </div>
          <i className="bi bi-chevron-right text-muted"></i>
        </Link>
        <hr className="my-1" />
    
        <Link to="/student/examination" className="d-flex align-items-center justify-content-between p-2 text-decoration-none text-dark" >
          <div className="d-flex align-items-center">
            <div className="d-flex align-items-center justify-content-center rounded-3 me-3" style={{ width: "36px", height: "36px", backgroundColor: "#3a3a4a" }} >
              <i className="bi bi-calendar-check text-white"></i>
            </div>
            <span> Examination </span>
          </div>
          <i className="bi bi-chevron-right text-muted"></i>
        </Link>

      </div>
    </div>
  );
}

export default ScheduleSection;