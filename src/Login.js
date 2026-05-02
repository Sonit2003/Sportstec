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

        // save token
        localStorage.setItem(
          "token",
          res.data.token
        );

        alert(
          "Login successful"
        );

        // redirect
        navigate("/events");

      } catch (error) {

        alert(
          "Invalid credentials"
        );

        console.log(error);
      }
    };

  return (
    <div>

      <h2>Login</h2>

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
        onClick={handleLogin}
      >
        Login
      </button>

      <p>

        New user?

        <Link to="/register">
          Register here
        </Link>

      </p>

    </div>
  );
}

export default Login;