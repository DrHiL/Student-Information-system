/** This component file is all about the examination dates for both midterm exam and final exam.
 * current version is still using the static data, and as for the next version, it would be using the firestore to handle all the data and also adding the feature on the admin ui, so that the admin can perform the CRUD operation
 */
import { useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function Examination() {
  
  let [activeTab, setActiveTab] = useState("midterm");

  // midterm exam schedule
  let midtermExams = [
    { id: 1, subject: "Web Development", date: "21st June", time: "13:00 - 15:00"},
    { id: 1, subject: "Advance Programming Language", date: "22nd June", time: "13:00 - 15:00"},
    { id: 1, subject: "Object Oriented Analysis and Design", date: "24th June", time: "14:00 - 16:00"},
    { id: 1, subject: "Data Structure and Algorithms", date: "25th June", time: "13:00 - 15:00"},
    { id: 1, subject: "English", date: "30th June", time: "13:00 - 15:00" },
  ];

  // Final exam schedule
  let finalExams = [
    { id: 1, subject: "Web Development", date: "10th Aug", time: "13:00 - 17:00"},
    { id: 1, subject: "Advance Programming Language", date: "11st Aug", time: "14:00 - 17:00"},
    { id: 1, subject: "Object Oriented Analysis and Design", date: "13th Aug", time: "13:30 - 16:30"},
    { id: 1, subject: "Data Structure and Algorithms", date: "14th Aug", time: "13:00 - 16:00"},
    { id: 1, subject: "English", date: "15th Aug", time: "13:00 - 15:30" },
  ];

  let examsToShow = activeTab === "midterm" ? midtermExams : finalExams;

  return (
    <div className="container py-4">

      <Link to="/student/home" className="text-decoration-none">&larr; Back</Link>

      <h2 className="mt-2 mb-4">Examination</h2>

      <div className="mb-3">
        <button className={activeTab === "midterm" ? "btn btn-danger me-2" : "btn btn-outline-danger me-2"} onClick={() => setActiveTab("midterm")} > Midterm </button>
        <button className={activeTab === "final" ? "btn btn-danger" : "btn btn-outline-danger"} onClick={() => setActiveTab("final")} > Final </button>
      </div>

      {/* display the available data*/}
      <div className="card">
        <div className="list-group list-group-flush">
          {examsToShow.length === 0 ? (
            <div className="list-group-item text-muted">No examination</div>
          ) : (
            examsToShow.map((exam) => (
              <div key={exam.id} className="list-group-item d-flex justify-content-between">
                <span>
                  <strong>{exam.date}</strong> &nbsp; {exam.time}
                </span>
                <span>{exam.subject}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Examination;









