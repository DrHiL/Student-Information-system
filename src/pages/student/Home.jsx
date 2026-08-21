import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../services/firebase";
import TodaySummary from "../../components/student/TodaySummary";
import NewsFeed from "../../components/student/NewsFeed";
import ProfileSidebar from "../../components/student/ProfileSidebar";
import ScheduleSection from "../../components/student/ScheduleSection";
import AcademicRecord from "../../components/student/AcademicRecord";
import AdvisingSection from "../../components/student/AdvisingSection";
import SupportSection from "../../components/student/SupportSection";
import "bootstrap/dist/css/bootstrap.min.css";
import "../student/styles/Home.css";

/** Combining all of the components together */
function Home() {
  // Runs when the Logout button is clicked - signs the student out
  // of Firebase, then sends them back to the Login page.
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <div className="home-page-background">
      <div className="container-fluid py-4">
        <div className="row">
          <div className="col-lg-8 mb-4">
            <TodaySummary />
            <NewsFeed />
          </div>

          <div className="col-lg-4 sidebar-scroll">
            <ProfileSidebar />
            <ScheduleSection />
            <AcademicRecord />
            <AdvisingSection />
            <SupportSection />

            {/* Logout button - sits below Support, at the bottom of the sidebar */}
            <button
              className="btn btn-danger w-100 mt-4"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
