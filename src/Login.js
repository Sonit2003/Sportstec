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



  const handleLogin =
    async () => {

      try {

        const res =
          await axios.post(

            "http://localhost:5000/auth/login",

            {
              email,
              password
            }

          );


        // Save token
        localStorage.setItem(
          "token",
          res.data.token
        );


        alert(
          "Login successful"
        );


        navigate(
          "/events"
        );

      }

      catch(error){

        alert(
          "Invalid credentials"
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

              className="form-control mb-3"

              placeholder="Email"

              onChange={(e)=>

                setEmail(
                  e.target.value
                )

              }

            />


            <input

              type="password"

              className="form-control mb-3"

              placeholder="Password"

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

            >

              Login

            </button>


            <p className="mt-3 text-center">

              New User?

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