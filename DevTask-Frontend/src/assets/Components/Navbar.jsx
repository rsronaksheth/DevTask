import React from 'react'
import { NavLink } from 'react-router-dom';
import { useState } from 'react'
import AddTaskModal from './AddTaskModal'
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../../redux/authSlice';
import { logoutUser } from '../../api/authAPI';
import './Navbar.css'

const Navbar = () => {
    const [showModal, setShowModal] = useState(false);
    const navigate = useNavigate();
const dispatch = useDispatch();

const handleLogout = async () => {
        try {
            await logoutUser();
            dispatch(logout());
            navigate('/login');
        }
        catch (error) {
            console.log(error.response?.data?.message || "Logout failed");
        }
    };
  return (
    <>
    <div className='main'>
        <div className='logo'>    
        </div>
        <NavLink to="/" className="nav-btn leftmost">
            In Progress
        </NavLink>

        <NavLink to="/todo" className="nav-btn">
            To Do
        </NavLink>

        <NavLink to="/done" className="nav-btn">
            Done
        </NavLink>
        <div className="addTask-btn">
            <button onClick={()=> setShowModal(true)}>
                + Add Task
            </button>
        </div>
        <div className="logout-btn">
            <button onClick={handleLogout}>
                Logout
            </button>
        </div>
    </div>
    {showModal && (
            <AddTaskModal
                onClose={() => setShowModal(false)}
            />
        )}
    </>
  )
}

export default Navbar