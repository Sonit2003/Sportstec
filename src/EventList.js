import { useEffect, useState } from "react";

function EventList() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/events")
      .then(res => res.json())
      .then(data => setEvents(data));
  }, []);

  return (
    <div>
      <h1>Sports Events</h1>

      {events.map(event => (
        <div key={event.id}>
          <h3>{event.title}</h3>
          <p>{event.location}</p>
        </div>
      ))}
    </div>
  );
}

export default EventList;