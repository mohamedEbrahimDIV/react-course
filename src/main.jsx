import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Toaster } from "react-hot-toast";
// import React from 'react'

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Toaster toastOptions={{
      duration:1500,
      style: {background:"#111", color:"#fc0", borderRadius:"20px", width:"200px",}
    }}/>
    <App />
  </StrictMode>,
);
