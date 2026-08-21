import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../services/firebase";

function NewsFeed() {
  let [newsItems, setNewsItems] = useState([]);

  //connect with the firebase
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
      });
    }

    setNewsItems(list);
  }


  useEffect(() => {
    loadAnnouncements();
  }, []);

  return (
    <div className="card">
      <div className="card-body">
        <h3 className="card-title">University Annoucements</h3>

        {newsItems.length === 0 ? ( <p className="text-muted mb-0">No Annoucements</p> ) : ( newsItems.map((item) => {
          
            let descriptionText = null;
            if (item.description) {
              descriptionText = <p className="mb-1">{item.description}</p>;
            }

            return (
              <div key={item.id} className="border-bottom py-2">
                <p className="mb-1 fw-semibold">{item.title}</p>
                {descriptionText}
                <small className="text-muted">{item.date}</small>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default NewsFeed;