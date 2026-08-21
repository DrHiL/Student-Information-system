function WeeklySchedule() {
  return (
    <div className="table-responsive">
      <table className="table table-bordered text-center align-middle">
        <thead>
          <tr>
            <th>Day / Time</th>
            <th>7:00-8:00</th>
            <th>9:00-10:00</th>
            <th>11:00-12:00</th>
            <th>13:00-14:00</th>
            <th>15:00-16:00</th>
            <th>17:00-18:00</th>
            <th>19:00-20:00</th>
          </tr>
        </thead>
        <tbody>
          
          {/* Monday  */}
          <tr>
            <th>Mon</th>
            <td></td>
            <td></td>
            <td></td>
            <td>
              
              <div style={{ backgroundColor: "#7ac943", color: "#fff", borderRadius: "8px", padding: "6px", fontSize: "12px", }} >
                {" "} Advanced Programming Language <br /> APL{" "}
              </div>


            </td>
            <td></td>
            <td></td>
            <td></td>
          </tr>

          {/* Tuesday  */}
          <tr>
            <th>Tue</th>
            <td>
              {" "}
              
              <div style={{ backgroundColor: "#2f6f2f", color: "#fff", borderRadius: "8px", padding: "6px", fontSize: "12px", }}>
                {" "} Object Oriented Analysis and Design <br /> OOAD{" "}
              </div>

            </td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
          </tr>

          {/* Wednesday */}
          <tr>
            <th>Wed</th>
            <td></td>
            <td></td>
            <td></td>
            <td>

              <div style={{ backgroundColor: "#1a331a", color: "#fff", borderRadius: "8px", padding: "6px", fontSize: "12px", }} >
                {" "} English <br /> EN{" "}
              </div>
              
            </td>
            <td></td>
            <td></td>
            <td></td>
          </tr>

          {/* Thursday  */}
          <tr>
            <th>Thu</th>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td>

              <div style={{ backgroundColor: "#f4a261", color: "#fff", borderRadius: "8px", padding: "6px", fontSize: "12px", }} >
                Database Management System <br /> DMS
              </div>

            </td>
            <td></td>
            <td></td>
          </tr>

          {/* Friday  */}
          <tr>
            <th>Fri</th>
            <td></td>
            <td></td>
            <td></td>
            <td>
              
              <div style={{ backgroundColor: "#fddcb0", color: "#333", borderRadius: "8px", padding: "6px", fontSize: "12px", }} >
                {" "} Data Structure and Algorithms <br /> C305
              </div>

            </td>
            <td></td>
            <td></td>
            <td></td>
          </tr>

          {/* Saturday  */}
          <tr>
            <th>Sat</th>
            <td></td>
            <td></td>
            <td></td>
            <td>
              <div  style={{ backgroundColor: "#b980e0",color: "#fff", borderRadius: "8px",  padding: "6px", fontSize: "12px",}} >
                Web and Cloud Technology <br /> WCT{" "}
              </div>
            </td>
            <td></td>
            <td></td>
            <td></td>
          </tr>

          {/* Sunday  */}
          <tr>
            <th>Sun</th>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default WeeklySchedule;
