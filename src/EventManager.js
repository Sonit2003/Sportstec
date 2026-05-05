import {

  useEffect,

  useState

} from "react";

import axios from "axios";


function EventManager() {

  const [events, setEvents] =
    useState([]);

  const [roles, setRoles] =
    useState([]);

  const [editingId, setEditingId] =
    useState(null);

  const [formData, setFormData] =
    useState({

      title: "",

      location: "",

      event_date: ""

    });




  const fetchProfile =
    async () => {

      const res =
        await axios.get(

          "http://localhost:5000/auth/me",

          {

            withCredentials:
            true

          }

        );


      setRoles(
        res.data.roles
      );

    };




  const fetchEvents =
    async () => {

      const res =
        await axios.get(

          "http://localhost:5000/events",

          {

            withCredentials:
            true

          }

        );


      setEvents(
        res.data
      );

    };




  useEffect(() => {

    fetchProfile();

    fetchEvents();

  }, []);




  const isAdmin =
    roles.includes(
      "admin"
    );




  const handleChange =
    (e) => {

      setFormData({

        ...formData,

        [e.target.name]:
        e.target.value

      });

    };





  const handleSubmit =
    async () => {

      if(editingId){

        await axios.put(

          `http://localhost:5000/events/${editingId}`,

          formData,

          {

            withCredentials:
            true

          }

        );

      }

      else {

        await axios.post(

          "http://localhost:5000/events",

          formData,

          {

            withCredentials:
            true

          }

        );

      }


      fetchEvents();

    };





  const handleEdit =
    (event) => {

      setEditingId(
        event.id
      );


      setFormData({

        title:
        event.title,

        location:
        event.location,

        event_date:
        event.event_date
        ?.split("T")[0]

      });

    };






  const handleDelete =
    async (id) => {

      await axios.delete(

        `http://localhost:5000/events/${id}`,

        {

          withCredentials:
          true

        }

      );


      fetchEvents();

    };






  const handleLogout =
    async () => {

      await axios.post(

        "http://localhost:5000/auth/logout",

        {},

        {

          withCredentials:
          true

        }

      );


      window.location.href =
        "/login";

    };







  return (

    <div className="container mt-4">

      <button

        className=
        "btn btn-dark mb-4"

        onClick=
        {handleLogout}

      >

        Logout

      </button>




      {
        isAdmin
        && (

          <div className="card p-4 mb-4">

            <h3>

              Event Form

            </h3>


            <input

              name="title"

              className=
              "form-control mb-2"

              placeholder="Title"

              value={
                formData.title
              }

              onChange={
                handleChange
              }

            />


            <input

              name="location"

              className=
              "form-control mb-2"

              placeholder="Location"

              value={
                formData.location
              }

              onChange={
                handleChange
              }

            />


            <input

              type="date"

              name="event_date"

              className=
              "form-control mb-2"

              value={
                formData.event_date
              }

              onChange={
                handleChange
              }

            />


            <button

              className=
              "btn btn-primary"

              onClick={
                handleSubmit
              }

            >

              Submit

            </button>

          </div>

        )
      }






      {
        events.map(

          (event) => (

            <div

              key={
                event.id
              }

              className=
              "card p-3 mb-3"

            >

              <h4>

                {
                  event.title
                }

              </h4>


              <p>

                {
                  event.location
                }

              </p>



              {
                isAdmin
                && (

                  <div>

                    <button

                      className=
                      "btn btn-warning me-2"

                      onClick={
                        () =>
                        handleEdit(
                          event
                        )
                      }

                    >

                      Edit

                    </button>



                    <button

                      className=
                      "btn btn-danger"

                      onClick={
                        () =>
                        handleDelete(
                          event.id
                        )
                      }

                    >

                      Delete

                    </button>

                  </div>

                )
              }

            </div>

          )

        )
      }

    </div>

  );

}

export default EventManager;