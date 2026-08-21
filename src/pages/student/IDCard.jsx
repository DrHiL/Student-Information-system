import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import idCard from "../../assets/images/ID.jpg";
/** Student digital ID card */
function IDCard() {

  const cardInfo = {
    name: "Thyrith",
    studentId: "6642048",
    faculty: "Engineering",
    major: "Information Technology Engineering",
  };

  return (
    <div className="container py-4">
      {/* Back link */}
      <Link to="/student/home" className="text-decoration-none">&larr; Back</Link>

      <h2 className="mt-2 mb-4">ID Card</h2>
      <img src={idCard} alt="My IDCard"  style={{width : "60%", height: "50%", marginLeft : "250px", marginTop: " 200px"}} />
    </div>
    );
}
export default IDCard;