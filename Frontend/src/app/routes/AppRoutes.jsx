import React, { useEffect } from 'react'
import { createBrowserRouter, RouterProvider } from "react-router"
import AuthLayout from '../layouts/authLayout'
import Login from '../features/auth/ui/pages/Login'
import Register from '../features/auth/ui/pages/Register'
import DashboardLayout from '../layouts/DashboardLayout'
import Home from '../features/deshboard/ui/pages/Home'
import { useDispatch } from 'react-redux'
import { currentLoggedEmployee } from '../features/auth/state/auth/authAction'
import PublicRoute from '../protectedRoutes/PublicRoute'
import ProtectedRoute from '../protectedRoutes/ProtectedRoute'
const AppRoutes = () => {
    let dispatch = useDispatch()

    useEffect(() => {
        (() => {
            dispatch(currentLoggedEmployee())
        })();
    }, [dispatch])
    let router = createBrowserRouter([
        {
            path: "/",
            element: <PublicRoute />,
            children: [
                {
                    path: "",
                    element: <AuthLayout />,
                    children: [
                        {
                            path: "",
                            element: <Login />
                        },
                        {
                            path: "/register",
                            element: <Register />
                        }
                    ]
                },

            ]
        },

        {
            path: "/Home",
            element: <ProtectedRoute />,
            children: [
                {
                    path: "",
                    element: <DashboardLayout />,
                    children: [
                        {
                            path: "",
                            element: <Home />
                        }
                    ]
                }
            ]

        }
    ])
    return <RouterProvider router={router} />
};

export default AppRoutes
