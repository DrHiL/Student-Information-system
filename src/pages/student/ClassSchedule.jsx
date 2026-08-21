/** This file handle the information below the class schedule table */
import { Link } from "react-router-dom";
import WeeklySchedule from "../../components/student/WeeklySchedule";
import "bootstrap/dist/css/bootstrap.min.css";

function ClassSchedule() {
  
  return (
    <div className="container py-4">

      <Link to="/student/home" className="text-decoration-none">&larr; Back</Link>

      <h2 className="mt-2 mb-4">Class Schedule</h2>

      
      <WeeklySchedule /> {/* time table*/}
      
      {/* Details on class table  */}
      <div className="card mt-4">
        <div className="list-group list-group-flush">

          <div className="list-group-item d-flex justify-content-between">
            <span><strong> Mon </strong> &nbsp; 13:00-14:00 </span>
            <span> Advanced Programming language (APL)</span>
          </div>

          <div className="list-group-item d-flex justify-content-between">
            <span><strong> Tue </strong> &nbsp; 7:00-8:00</span>
            <span>Object Oriented Analysis and Desgin (OOAD)</span>
          </div>

          <div className="list-group-item d-flex justify-content-between">
            <span><strong> Wed </strong> &nbsp; 13:00-14:00</span>
            <span>English (ENG)</span>
          </div>

          <div className="list-group-item d-flex justify-content-between">
            <span><strong> Thu </strong> &nbsp; 15:00-16:00</span>
            <span> Database Management System (DMS)</span>
          </div>

          <div className="list-group-item d-flex justify-content-between">
            <span><strong> Fri </strong> &nbsp; 13:00-14:00</span>
            <span>Data Structure and Algorithms (DSA)</span>
          </div>

          <div className="list-group-item d-flex justify-content-between">
            <span><strong> Sat</strong> &nbsp; 13:00-14:00</span>
            <span>Web and Cloud Technology (WCT)</span>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ClassSchedule;












