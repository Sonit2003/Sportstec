import { useEffect, useState } from "react";
import axios from "axios";

function EventManager() {

  const [events, setEvents] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    event_date: ""
  });

  const [editingId, setEditingId] = useState(null);

  // Fetch Events
  const fetchEvents = async () => {
    const res = await axios.get(
      "http://localhost:5000/events"
    );

    setEvents(res.data);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // Handle input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Create or Update
  const handleSubmit = async () => {

    if (editingId) {

      await axios.put(
        `http://localhost:5000/events/${editingId}`,
        formData
      );

    } else {

      await axios.post(
        "http://localhost:5000/events",
        formData
      );
    }

    setFormData({
      title: "",
      location: "",
      event_date: ""
    });

    setEditingId(null);

    fetchEvents();
  };

  // Delete
  const handleDelete = async (id) => {

    await axios.delete(
      `http://localhost:5000/events/${id}`
    );

    fetchEvents();
  };

  // Edit
  const handleEdit = (event) => {

    setEditingId(event.id);

    setFormData({
      title: event.title,
      location: event.location,
      event_date: event.event_date?.split("T")[0]
    });
  };

  const handleLogout = () => {

  localStorage.removeItem("token");

  window.location.href = "/login";
};


  return (
    <div>

      <h1>Sports Event Manager</h1>

      <input
        name="title"
        placeholder="Title"
        value={formData.title}
        onChange={handleChange}
      />

      <input
        name="location"
        placeholder="Location"
        value={formData.location}
        onChange={handleChange}
      />

      <input
        type="date"
        name="event_date"
        value={formData.event_date}
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>
        {editingId ? "Update" : "Create"}
      </button>

      <hr />

      {events.map((event) => (

        <div key={event.id}>

          <h3>{event.title}</h3>
          <p>{event.location}</p>
          <p>{event.event_date?.split("T")[0]}</p>

          <button
            onClick={() => handleEdit(event)}
          >
            Edit
          </button>

          <button
            onClick={() => handleDelete(event.id)}
          >
            Delete
          </button>

        </div>

      ))}

    <button onClick={handleLogout}>
  Logout
</button>

    </div>
  );
}

export default EventManager;