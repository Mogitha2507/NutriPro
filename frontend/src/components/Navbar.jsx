import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import logo from '../assets/logo.svg'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    navigate('/')
    // Log out after leaving the protected page
    setTimeout(logout)
  }

  return (
    <header className="navbar">
      <Link to="/" className="brand"><img src={logo} alt="" width="28" /> Nutrify</Link>
      <nav>
        {user ? (
          <>
            <NavLink to="/dashboard">Dashboard</NavLink>
            <NavLink to="/foods">Food Library</NavLink>
            <NavLink to="/tracking">My Tracking</NavLink>
            <NavLink to="/profile">Profile</NavLink>
            {user.role === 'admin' && <><NavLink to="/add-food">Add Food</NavLink><NavLink to="/users">Users</NavLink></>}
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <><NavLink to="/login">Login</NavLink><NavLink to="/register">Register</NavLink></>
        )}
      </nav>
    </header>
  )
}
