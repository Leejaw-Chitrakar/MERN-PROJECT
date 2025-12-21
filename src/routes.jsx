import { createBrowserRouter } from "react-router-dom";
import React, { Suspense } from 'react';
import RootLayout from "./layout/RootLayout";

// Lazy load pages
const Home = React.lazy(() => import("./pages/Home"));
const Login = React.lazy(() => import("./pages/Login"));
const SignupPage = React.lazy(() => import("./pages/SignupPage"));
const Profile = React.lazy(() => import("./pages/Profile"));
const Cart = React.lazy(() => import("./pages/Cart"));
const AdminDashboard = React.lazy(() => import("./pages/AdminDashboard"));

// Loading fallback
const Loading = () => <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>Loading...</div>;


const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "login",
        element: <Suspense fallback={<Loading />}><Login /></Suspense>,
      },
      {
        path: "signup",
        element: <Suspense fallback={<Loading />}><SignupPage /></Suspense>,
      },
      {
        path: "cart",
        element: <Suspense fallback={<Loading />}><Cart /></Suspense>,
      },
      {
        path: "profile",
        element: <Suspense fallback={<Loading />}><Profile /></Suspense>,
      },
      {
        path: "admin",
        element: <Suspense fallback={<Loading />}><AdminDashboard /></Suspense>,
      },
      {
        path: "/",

        index: true,
        element: <Suspense fallback={<Loading />}><Home /></Suspense>,
      },
    ],
  },
]);

export default router;
