import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import "./styles/main.scss";
import "bootstrap-icons/font/bootstrap-icons.css";

import App from "./App";
import Error from "./pages/Error";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Portfolio from "./pages/Portfolio";
import Resume from "./pages/Resume";

// Define the accessible routes, and which components respond to which URL
export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <main className="container py-5" id="main-content" tabIndex="-1"><Error /></main>,
    children: [
      {
        index: true,
        element: <About />,
      },
      {
        path: "portfolio",
        element: <Portfolio />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "resume",
        element: <Resume />,
      },
      {
        path: "Portfolio",
        element: <Navigate to="/portfolio" replace />,
      },
      {
        path: "Resume",
        element: <Navigate to="/resume" replace />,
      },
      {
        path: "Contact",
        element: <Navigate to="/contact" replace />,
      },
      {
        path: "*",
        element: <Error isNotFound />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />,
);
