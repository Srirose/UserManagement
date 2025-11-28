import React, { useEffect, useState } from 'react'
import api from '../api/axiosInstance'
import { useAuth } from '../context/AuthContext'

export default function UsersList() {
  const [users, setUsers] = useState([])
  const { refreshAccessToken } = useAuth()

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users') // GET /api/users -> proxy to backend
      setUsers(res.data)
    } catch (err) {
      // If 401, try to refresh and retry
      if (err.response?.status === 401) {
        await refreshAccessToken()
        const res2 = await api.get('/users')
        setUsers(res2.data)
      } else console.error(err)
    }
  }

  const deleteUser = async (id) => {
    if (!confirm('Delete this user?')) return;
    await api.delete(`/users/${id}`)
    setUsers(prev => prev.filter(u => u._id !== id))
  }

  return (
    <div>
      <h1>All Users</h1>
      <table>
        <thead>
          <tr><th>Profile</th><th>Name</th><th>Email</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u._id}>
              <td><img src={u.profile_image} alt="" width={50} /></td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <button onClick={() => /* navigate to view */ null}>View</button>
                <button onClick={() => /* navigate to edit */ null}>Edit</button>
                <button onClick={() => deleteUser(u._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
