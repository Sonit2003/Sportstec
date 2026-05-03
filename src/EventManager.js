import {
  useEffect,
  useState
} from "react";

import axios from "axios";

import {
  jwtDecode
} from "jwt-decode";


function EventManager() {

  const [events, setEvents] =
    useState([]);

  const [formData, setFormData] =
    useState({

      title: "",
      location: "",
      event_date: ""

    });

  const [editingId, setEditingId] =
    useState(null);



  const token =
    localStorage.getItem(
      "token"
    );


  let userRole =
    null;

  if(token){

    const decoded =
      jwtDecode(
        token
      );

    userRole =
      decoded.role;

  }



  const fetchEvents =
    async () => {

      const res =
        await axios.get(

          "http://localhost:5000/events"

        );

      setEvents(
        res.data
      );

    };



  useEffect(() => {

    fetchEvents();

  }, []);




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

      const config = {

        headers: {

          authorization:
          token

        }

      };


      if(editingId){

        await axios.put(

          `http://localhost:5000/events/${editingId}`,

          formData,

          config

        );

      }

      else {

        await axios.post(

          "http://localhost:5000/events",

          formData,

          config

        );

      }


      setFormData({

        title: "",
        location: "",
        event_date: ""

      });

      setEditingId(
        null
      );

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

          headers: {

            authorization:
            token

          }

        }

      );

      fetchEvents();

    };






  const handleLogout =
    () => {

      localStorage.removeItem(
        "token"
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
        userRole === "admin"
        && (

          <div className="card p-4 mb-4 shadow">

            <h3 className="mb-3">

              {
                editingId
                ?

                "Update Event"

                :

                "Create Event"

              }

            </h3>


            <input

              name="title"

              className=
              "form-control mb-3"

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
              "form-control mb-3"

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
              "form-control mb-3"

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

              {
                editingId
                ?

                "Update"

                :

                "Create"

              }

            </button>

          </div>

        )
      }





      {
        events.map(
          (event) => (

            <div

              className=
              "card p-3 mb-3 shadow"

              key={
                event.id
              }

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
                userRole === "admin"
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