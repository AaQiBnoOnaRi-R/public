import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
// autoAuth runs early to populate localStorage with dev token when enabled
import "./utils/autoAuth";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/hero.css";
import "./styles/animations.css";


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
