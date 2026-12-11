import { useAuth } from '../context/AuthContext'

export default function Profile() {
  const { user } = useAuth()

  return (
    <>
      <h1>My Profile</h1>

      {user ? (
        <div className="card profile">
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Role:</strong> {user.role}</p>
          <p><strong>User ID:</strong> {user._id}</p>
        </div>
      ) : (
        <p className="error">Please login to view your profile.</p>
      )}
    </>
  )
}