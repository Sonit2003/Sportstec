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

        // redirect
        navigate("/login");

      } catch (error) {

        alert(
          "Registration failed"
        );

        console.log(error);
      }
    };

  return (
    <div>

      <h2>Register</h2>

      <input
        placeholder="Name"
        onChange={(e) =>
          setName(
            e.target.value
          )
        }
      />

      <br /><br />

      <input
        placeholder="Email"
        onChange={(e) =>
          setEmail(
            e.target.value
          )
        }
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setPassword(
            e.target.value
          )
        }
      />

      <br /><br />

      <button
        onClick={handleRegister}
      >
        Register
      </button>

      <p>

        Already have an account?

        <Link to="/login">
          Login here
        </Link>

      </p>

    </div>
  );
}

export default Register;