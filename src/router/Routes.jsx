import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home";
import Error from "../component/Error";
import Login from "../pages/Login";
import Register from "../pages/Register";
import DetailsLayout from "../layout/DetailsLayout";
import CompanyDetail from "../component/CompanyDetail";
import AuthLayout from "../layout/AuthLayout";
import Password from "../component/Password";
import PrivetRoutes from "./PrivetRoutes";
import Profile from "../component/Profile";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
    ],
  },
  {
    path: "/companyDetails",
    element: <DetailsLayout />,
    children: [
      {
        path: ":id", // Relative path instead of absolute
        element: <PrivetRoutes><CompanyDetail /></PrivetRoutes>,
        loader: async () => {
          const response = await fetch("/jobs.json");
          if (!response.ok) throw new Error("Failed to fetch jobs");
          return response.json();
        },
      },
      {
        path:'/companyDetails/profile',
        element: <PrivetRoutes><Profile></Profile></PrivetRoutes>
      }
    ],
  },
 
  {
    path: "/",
    Component: AuthLayout,
    children:[
        {
            path: '/login',
            Component: Login
        },
        {
            path: "/register",
            Component: Register
           
        },
        {
          path:'/forget',
          Component: Password

        }
    ]
  },
  
  {
    path: "*",
    element: <Error />,
  },
]);
