import { useState } from "react";

import axios from "axios";

import {
  useNavigate,
  Link
} from "react-router-dom";


function Register() {

  const navigate =
    useNavigate();


  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");



  const handleRegister =
    async () => {

      try {

        await axios.post(

          "http://localhost:5000/auth/register",

          {
            name,
            email,
            password
          }

        );


        alert(
          "Registration successful"
        );


        navigate(
          "/login"
        );

      }

      catch(error){

        alert(
          "Registration failed"
        );

      }

    };



  return (

    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-4">

          <div className="card shadow p-4">

            <h2 className="text-center mb-4">

              Register

            </h2>


            <input

              className="form-control mb-3"

              placeholder="Name"

              onChange={(e)=>

                setName(
                  e.target.value
                )

              }

            />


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
              "btn btn-success w-100"

              onClick=
              {handleRegister}

            >

              Register

            </button>


            <p className="mt-3 text-center">

              Already have an account?

              <Link
                to="/login"
              >

                Login

              </Link>

            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Register;