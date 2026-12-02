import { useState } from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Navbar from './assets/Components/Navbar'
import Inprogress from './assets/Components/Inprogress'
import Done from './assets/Components/Done'
import Todo from './assets/Components/Todo'
import Login from './assets/Components/Auth/Login';
import Signup from './assets/Components/Auth/Signup';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getCurrentUser } from './api/authAPI';
import { setUser, logout } from './redux/authSlice';
import ProtectedRoute from './assets/Components/Auth/ProtectedRoute';

const router=createBrowserRouter(
  [
    {
      path:"/",
      element:
      <ProtectedRoute>
      <div>
        <Navbar/>
        <Inprogress />
      </div>
      </ProtectedRoute>
    },
    {
      path:"/todo",
      element:
      <ProtectedRoute>
      <div>
        <Navbar/>
        <Todo />
      </div>
      </ProtectedRoute>
    },
    {
      path:"/done",
      element:
      <ProtectedRoute>
      <div>
        <Navbar />
        <Done />
      </div>
      </ProtectedRoute>
    },
    { path: "/login", element: <Login /> },
    { path: "/signup", element: <Signup /> },
  ]
)

function App() {
  const dispatch = useDispatch();
  useEffect(() => {
      const checkAuth = async () => {
          try {
              const data = await getCurrentUser();
              dispatch(setUser(data.user));
          }
          catch (error) {
              dispatch(logout());
          }
      };

      checkAuth();
  }, [dispatch]);
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
