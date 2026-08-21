import "bootstrap-icons/font/bootstrap-icons.css";

const studyOffice = "https://t.me/+2N5cth6hKMg0M2Jl";
const itCenter = "https://t.me/ruppitcenter";

function SupportSection() {
  // Last section, for requesting supports

  return (
    <div className="mt-4">
      <p className="text-muted text-uppercase small mb-2">Support</p>

      {/* it center when needed to seek the support */}
      <div className="bg-light rounded-4 p-2">
        <a href={itCenter} target="_blank" rel="noreferrer" className="d-flex align-items-center justify-content-between p-2 text-decoration-none text-dark" >
          <div className="d-flex align-items-center">
            <div className="d-flex align-items-center justify-content-center rounded-3 me-3" style={{ width: "36px", height: "36px", backgroundColor: "#3a3a4a", }} >
              <i className="bi bi-headset text-white"></i>
            </div>
            <span>IT Center</span>
          </div>
          <i className="bi bi-chevron-right text-muted"></i>
        </a>

        <hr className="my-1" />

        {/* study office telegram */}
        <a href={studyOffice} target="_blank" rel="noreferrer" className="d-flex align-items-center justify-content-between p-2 text-decoration-none text-dark" >
          <div className="d-flex align-items-center">
            <div className="d-flex align-items-center justify-content-center rounded-3 me-3" style={{ width: "36px", height: "36px", backgroundColor: "#3a3a4a", }}>
              <i className="bi bi-book text-white"></i>
            </div>
            <span> Study Office </span>
          </div>
          <i className="bi bi-chevron-right text-muted"></i>
        </a>
      </div>
    </div>
  );
}

export default SupportSection;

