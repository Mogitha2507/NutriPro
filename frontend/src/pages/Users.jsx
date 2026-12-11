import useApi from '../services/useApi'

export default function Users() {
  const { data = [], loading, error } = useApi('/uses')
  return (
    <>
      <h1>Users</h1>
      {loading && <p>Loading…</p>}
      {error && <p className="error">{error}</p>}
      <div className="card scroll">
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Age</th><th>Height</th><th>Weight</th><th>Role</th></tr></thead>
          <tbody>
            {data.map((u) => (
              <tr key={u._id}><td>{u.name}</td><td>{u.email}</td><td>{u.age ?? '-'}</td><td>{u.height}</td><td>{u.weight}</td><td>{u.role}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
