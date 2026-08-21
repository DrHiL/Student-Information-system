import "bootstrap-icons/font/bootstrap-icons.css";

function showUnderMaintaenance() {
  alert("Under maintaining");
}

function AcademicRecord() {
  return (
    <div className="mt-4">
      <p className="text-muted text-uppercase small mb-2"> Academic Records</p>

      <div className="bg-light rounded-4 p-2">
        {/* Grade list */}
        <div className="d-flex align-items-center justify-content-between p-2" style={{ cursor: "pointer" }} onClick={showUnderMaintaenance} >
          <div className="d-flex align-items-center">
            <div className="d-flex align-items-center justify-content-center rounded-3 me-3" style={{ width: "36px", height: "36px", backgroundColor: "#3a3a4a", }} >
              <i className="bi bi-award text-white"></i>
            </div>
            <span> Grade List </span>
          </div>
          <i className="bi bi-chevron-right text-muted"></i>
        </div>

        <hr className="my-1" />

        {/* Grade Estimate */}
        <div className="d-flex align-items-center justify-content-between p-2" style={{ cursor: "pointer" }} onClick={showUnderMaintaenance} >
          <div className="d-flex align-items-center">
            <div className="d-flex align-items-center justify-content-center rounded-3 me-3" style={{ width: "36px", height: "36px", backgroundColor: "#3a3a4a", }} >
              <i className="bi bi-calculator text-white"></i>
            </div>
            <span>Grade Estimation</span>
          </div>
          <i className="bi bi-chevron-right text-muted"></i>
        </div>

        <hr className="my-1" />

        
        {/* Supplement Exam Request */}
        <div className="d-flex align-items-center justify-content-between p-2" style={{ cursor: "pointer" }} onClick={showUnderMaintaenance}>
          <div className="d-flex align-items-center">
            <div className="d-flex align-items-center justify-content-center rounded-3 me-3" style={{ width: "36px", height: "36px", backgroundColor: "#3a3a4a", }}>
              <i className="bi bi-file-earmark-text text-white"></i>
            </div>
            
            <span> Supplyment Exam</span>
          
          </div>
          <i className="bi bi-chevron-right text-muted"></i>
        </div>
      </div>
    </div>
  );
}

export default AcademicRecord;
