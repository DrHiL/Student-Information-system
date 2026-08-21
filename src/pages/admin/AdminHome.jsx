/** This component file displays the admin dashboard */
import { useState, useEffect } from "react";
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc} from "firebase/firestore";
import { db, auth } from "../../services/firebase";
import AdminSidebar from "../../components/admin/AdminSidebar";
import "bootstrap/dist/css/bootstrap.min.css";

function AdminHome() {

  let [announcements, setAnnouncements] = useState([]);

  // storing the values
  let [title, setTitle] = useState("");
  let [description, setDescription] = useState("");
  let [date, setDate] = useState("");

  //holds the id of the current editing post
  let [editingId, setEditingId] = useState(null);

  // this function will save the announcements
  async function loadAnnouncements() {
    let snapshot = await getDocs(collection(db, "announcements"));
    
    let list = [];

    for (let i = 0; i < snapshot.docs.length; i++) {
      let document = snapshot.docs[i];
      let data = document.data();

      list.push({
        id: document.id,
        title: data.title,
        description: data.description,
        date: data.date,
        postedBy: data.postedBy,
      });
    }

    setAnnouncements(list);
  }

  useEffect(() => {
    loadAnnouncements();
  }, []);

  //saves the post
  async function handleFormSubmit(event) {
    event.preventDefault();

    if (title === "" || date === "") {
      alert("Please fill in both the title and date.");
      return;
    }

    //check if there is no existing post, then return a new post 
    if (editingId === null) {
      await addDoc(collection(db, "announcements"), {
        title: title,
        description: description,
        date: date,
        postedBy: auth.currentUser.email,
      });
    } else {
      let announcementRef = doc(db, "announcements", editingId);
      await updateDoc(announcementRef, {
        title: title,
        description: description,
        date: date,
      });
    }

    setTitle("");
    setDescription("");
    setDate("");
    setEditingId(null);

    loadAnnouncements();
  }


  function handleEditClick(announcement) {
    setTitle(announcement.title);

    if (announcement.description) {
      setDescription(announcement.description);
    } else {
      setDescription("");
    }

    setDate(announcement.date);
    setEditingId(announcement.id);
  }

  // This runs when the admin delete any announcement
  async function handleDeleteClick(announcementId) {
    let confirmDelete = window.confirm("Delete this announcement?");

    if (confirmDelete === false) {
      return;
    }

    await deleteDoc(doc(db, "announcements", announcementId));
    loadAnnouncements();
  }


  function handleCancelClick() {
    setTitle("");
    setDescription("");
    setDate("");
    setEditingId(null);
  }

  let formHeading = "New announcement";
  let submitButtonText = "Post announcement";

  if (editingId !== null) {
    formHeading = "Edit announcement";
    submitButtonText = "Save changes";
  }

  return (
    <div className="d-flex">
      <AdminSidebar />

      <div className="flex-fill p-4">
        <h3 className="mb-1">Welcome back</h3>

        {/* Form for creating the announcement */}
        <div className="card mb-4">
          <div className="card-body">
            <h5 className="card-title">{formHeading}</h5>

            <form onSubmit={handleFormSubmit}>
              <div className="mb-2">
                <input type="text" className="form-control" placeholder="Announcement title" value={title} onChange={(event) => setTitle(event.target.value)} />
              </div>

              <div className="mb-2">
                <textarea className="form-control" placeholder="Announcement description" rows="3" value={description} onChange={(event) => setDescription(event.target.value)} ></textarea>
              </div>

              <div className="mb-3">
                <input type="text" className="form-control" placeholder="Date" value={date} onChange={(event) => setDate(event.target.value)} />
              </div>

              <button type="submit" className="btn btn-danger me-2">
                {submitButtonText}
              </button>

              {/* Cancel button when editing */}
              {editingId !== null ? ( <button type="button" className="btn btn-outline-secondary" onClick={handleCancelClick} > Cancel </button> ) : null}

            </form>
          </div>
        </div>

        <div className="card">
          <div className="list-group list-group-flush">
            {announcements.length === 0 ? ( <div className="list-group-item text-muted"> No announcements yet </div> ) : ( announcements.map((item) => {
                
                let descriptionText = null;
                if (item.description) {
                  descriptionText = <p className="mb-1">{item.description}</p>;
                }

                return (
                  <div key={item.id} className="list-group-item d-flex justify-content-between align-items-center" >
                    <div>
                      <p className="mb-1 fw-semibold">{item.title}</p>
                      {descriptionText}
                      <small className="text-muted">
                        {item.date} — Made by {item.postedBy}
                      </small>
                    </div>

                    <div>

                      <button className="btn btn-sm btn-outline-danger me-2" onClick={() => handleEditClick(item)}> Edit </button>
                      <button className="btn btn-sm btn-danger" onClick={() => handleDeleteClick(item.id)} > Delete </button>
                      
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminHome;