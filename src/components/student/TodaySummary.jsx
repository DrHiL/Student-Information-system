/**
 * This component use to display the summarization of the class
 */
function TodaySummary() {
  let classToday = {
    id: 1,
    name: "Advanced Programming Language",
    time: "13:00 - 15:00",
  };

  let examList = [
    { id: 1, subject: "Web Development", date: "21st July - 7:00 to 11:00" },
    { id: 2, subject: "Database Systems", date: "23rd July - 7:00 to 11:00" },
  ];

  return (
    <div>
      <div className="card mb-3">
        <div className="card-body">
          <h3 className="card-title">Today's Class</h3>
        
        {/* Check whether there are any classes. */}
          {classToday ? (
            <p> {" "} {classToday.id} {classToday.name} - {classToday.time} </p> ) : ( <p className="text-muted mb-0">No classes today</p> )}
        </div>
      </div>
            
         {/* check if there are any examinations */}
      <div className="card mb-3">
        <div className="card-body">
          <h3 className="card-title">Final Examination</h3> {examList.length > 0 ? ( examList.map((exam) => ( <p key={exam.id}> {" "} {exam.subject} - {exam.date} </p> )) ) : ( <p className="text-muted mb-0"> No examinations </p> )}
        </div>
      </div>
    </div>
  );
}

export default TodaySummary;
