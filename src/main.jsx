import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import "aos/dist/aos.css";
import "animate.css";
import "./index.css";
import router from "./routes/router";
import AuthProvider from "./contexts/AuthProvider";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
      <Toaster
        position="top-center"
        toastOptions={{
          style: { borderRadius: "999px", background: "#1c1917", color: "#fff", fontSize: "14px" },
        }}
      />
    </AuthProvider>
  </StrictMode>
);
