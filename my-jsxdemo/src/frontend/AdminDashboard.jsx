import { useEffect, useState } from "react"
import axios from "axios"

function AdminDashboard() {
  const [users, setUsers] = useState([])
  const [open, setOpen] = useState(false)
  const [tempUsers, setTempUsers] = useState([])

  const getUsers = async () => {
    const res = await axios.get("http://localhost:5000/api/auth/users")
    setUsers(res.data)
    setTempUsers(res.data)
  }

  useEffect(() => {
    getUsers()
  }, [])

  // toggle checkbox
  const handleChange = (id, field) => {
    const updated = tempUsers.map(u =>
      u._id === id ? { ...u, [field]: !u[field] } : u
    )
    setTempUsers(updated)
  }

  // save permissions
  const handleSave = async () => {
    for (let u of tempUsers) {
      await axios.put(`http://localhost:5000/api/auth/permission/${u._id}`, {
        canView: u.canView,
        canEdit: u.canEdit
      })
    }

    alert("Permissions Updated")
    setOpen(false)
    getUsers()
  }

  return (
    <div style={{ padding: "20px" }}>

      <h2>Admin Dashboard</h2>

      {/* Sidebar button */}
      <button onClick={() => setOpen(true)}>
        Permissions
      </button>

      {/* USERS TABLE */}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>View</th>
            <th>Edit</th>
          </tr>
        </thead>

        <tbody>
          {users.map(u => (
            <tr key={u._id}>
              <td>{u.fullname}</td>
              <td>{u.email}</td>

              {/* viewer */}
              <td>{u.canView ? "Yes" : "No"}</td>

              {/* edit button only if editor */}
              <td>
                {u.canEdit ? (
                  <button>Edit</button>
                ) : (
                  <button disabled>Hidden</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* POPUP */}
      {open && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "#000000aa"
        }}>
          <div style={{
            background: "white",
            margin: "50px auto",
            padding: "20px",
            width: "400px"
          }}>

            <h3>Set Permissions</h3>

            {tempUsers.map(u => (
              <div key={u._id} style={{ marginBottom: "10px" }}>
                <p>{u.fullname}</p>

                <label>
                  <input
                    type="checkbox"
                    checked={u.canView}
                    onChange={() => handleChange(u._id, "canView")}
                  />
                  Viewer
                </label>

                <label style={{ marginLeft: "10px" }}>
                  <input
                    type="checkbox"
                    checked={u.canEdit}
                    onChange={() => handleChange(u._id, "canEdit")}
                  />
                  Editor
                </label>
              </div>
            ))}

            <button onClick={handleSave}>Submit</button>
            <button onClick={() => setOpen(false)}>Close</button>

          </div>
        </div>
      )}

    </div>
  )
}

export default AdminDashboard