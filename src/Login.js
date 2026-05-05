import { useState } from "react";

import axios from "axios";

import {
  useNavigate,
  Link
} from "react-router-dom";


function Login() {

  const navigate =
    useNavigate();


  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);




  const handleLogin =
    async () => {

      try {

        setLoading(true);


        await axios.post(

          "http://localhost:5000/auth/login",

          {

            email,

            password

          },

          {

            // Important for cookies
            withCredentials:
            true

          }

        );


        alert(
          "Login successful"
        );


        // Redirect
        navigate(
          "/events"
        );

      }

      catch(error){

        console.log(
          error
        );


        alert(
          error.response?.data
          ?.message ||

          "Login failed"
        );

      }

      finally {

        setLoading(
          false
        );

      }

    };







  return (

    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-4">

          <div className="card shadow p-4">

            <h2 className="text-center mb-4">

              Login

            </h2>





            <input

              type="email"

              className=
              "form-control mb-3"

              placeholder=
              "Enter email"

              value={
                email
              }

              onChange={(e)=>

                setEmail(

                  e.target.value

                )

              }

            />





            <input

              type="password"

              className=
              "form-control mb-3"

              placeholder=
              "Enter password"

              value={
                password
              }

              onChange={(e)=>

                setPassword(

                  e.target.value

                )

              }

            />






            <button

              className=
              "btn btn-primary w-100"

              onClick=
              {handleLogin}

              disabled={
                loading
              }

            >

              {

                loading

                ?

                "Logging in..."

                :

                "Login"

              }

            </button>







            <p className="text-center mt-3">

              New User?

              {" "}

              <Link
                to="/register"
              >

                Register

              </Link>

            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Login;