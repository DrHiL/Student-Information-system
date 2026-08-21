import "bootstrap-icons/font/bootstrap-icons.css";

function showUnderMaintenance() {
  alert("Under maintaining");
}

function AdvisingSection() {
  return (
    <div className="mt-4">
      <p className="text-muted text-uppercase small mb-2">Advising 1/2026</p>

      <div
        className="bg-light rounded-4 p-2 d-flex align-items-center justify-content-between p-2" style={{ cursor: "pointer" }} onClick={showUnderMaintenance}
      >
        <div className="d-flex align-items-center">
          <div className="d-flex align-items-center justify-content-center rounded-3 me-3" style={{ width: "36px", height: "36px", backgroundColor: "#3a3a4a" }}
          >
            <i className="bi bi-person-lines-fill text-white"></i>
          </div>
          <span>Advising Information</span>
        </div>
        <i className="bi bi-chevron-right text-muted"></i>
      </div>

    </div>
  );
}



export default AdvisingSection;
