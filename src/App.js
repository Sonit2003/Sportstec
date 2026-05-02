import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./Login";
import Register from "./Register";
import EventManager from "./EventManager";
import ProtectedRoute from "./ProtectedRoute";

function App() {

  return (
    <BrowserRouter>

      <Routes>

        {/* Default route */}
        <Route
          path="/"
          element={
            <Navigate to="/login" />
          }
        />

        {/* Login page */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* Register page */}
        <Route
          path="/register"
          element={<Register />}
        />

        {/* Protected page */}
        <Route
          path="/events"
          element={
            <ProtectedRoute>
              <EventManager />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;