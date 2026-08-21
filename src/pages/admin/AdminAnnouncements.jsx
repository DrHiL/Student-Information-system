/**
 * This component file use for admins to perform the CRUD operation, where it is allowed to create, remove, edit, and view. 
 */
import { useState, useEffect } from "react";
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc} from "firebase/firestore";
import { db, auth } from "../../services/firebase";
import AdminSidebar from "../../components/admin/AdminSidebar";
import "bootstrap/dist/css/bootstrap.min.css";

function AdminAnnouncements() {
  let [announcements, setAnnouncements] = useState([]);

  // Form fields
  let [title, setTitle] = useState("");
  let [date, setDate] = useState("");

  let [editingId, setEditingId] = useState(null);

  let fetchAnnouncements = async () => {
    let querySnapshot = await getDocs(collection(db, "announcements"));
    let list = querySnapshot.docs.map((docItem) => ( {
      id: docItem.id,
      title: docItem.data().title,
      date: docItem.data().date,
      postedBy: docItem.data().postedBy,
    }));
    setAnnouncements(list);
  };

  //Load the announcements
  useEffect(() => {
    fetchAnnouncements();
  }, []);

  // save to the firestore, when the post is posted
  let handleSubmit = async (event) => {
    event.preventDefault();

    if (title === "" || date === "") {
      alert("Please fill in both the title and date.");
      return;
    }

    if (editingId === null) {
      await addDoc(collection(db, "announcements"), {
        title: title,
        date: date,
        postedBy: auth.currentUser.email,
      });
    } else {
      let announcementRef = doc(db, "announcements", editingId);
      await updateDoc(announcementRef, {
        title: title,
        date: date,
      });
    }

    // Clear the form and go back to "create new" mode.
    setTitle("");
    setDate("");
    setEditingId(null);

    fetchAnnouncements();
  };

  // start editing when the admin start editing a post
  let handleEdit = (announcement) => {
    setTitle(announcement.title);
    setDate(announcement.date);
    setEditingId(announcement.id);
  };

  // delete a post when the admin click on delete button
  let handleDelete = async (id) => {
    let confirmDelete = window.confirm("Delete this announcement?");
    if (confirmDelete === false) {
      return;
    }

    await deleteDoc(doc(db, "announcements", id));
    fetchAnnouncements();
  };

  let handleCancelEdit = () => {
    setTitle("");
    setDate("");
    setEditingId(null);
  };

  return (
    <div className="d-flex">
      <AdminSidebar />

      <div className="flex-fill p-4">
        <h3 className="mb-4">Announcements</h3>

        <div className="card mb-4">
          <div className="card-body">
            <h5 className="card-title">
              {editingId === null ? "New announcement" : "Edit announcement"}
            </h5>

            <form onSubmit={handleSubmit}>
              
              <div className="mb-2">
                <input type="text" className="form-control" placeholder="Announcement title" value={title} onChange={(e) => setTitle(e.target.value)} />
              </div>

              <div className="mb-3">
                <input type="text" className="form-control" placeholder="Date" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>

              <button type="submit" className="btn btn-danger me-2">

                {editingId === null ? "Post announcement" : "Save changes"}
              </button>

              {editingId !== null && ( <button type="button" className="btn btn-outline-secondary" onClick={handleCancelEdit} > Cancel </button> )}
            </form>
          </div>
        </div>

        {/* Display the posted announcements */}
        <div className="card">
          <div className="list-group list-group-flush">
            {announcements.length === 0 ? (
              <div className="list-group-item text-muted">
                No announcements yet
              </div>
            ) : (
              announcements.map((item) => (
                <div key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
                  <div>
                    <p className="mb-1">{item.title}</p>
                    <small className="text-muted">
                      {item.date} — Made by {item.postedBy}
                    </small>
                  </div>
                  
                  
                  <div>
                    <button className="btn btn-sm btn-outline-danger me-2" onClick={() => handleEdit(item)} > Edit </button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item.id)}> Delete </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminAnnouncements;


















