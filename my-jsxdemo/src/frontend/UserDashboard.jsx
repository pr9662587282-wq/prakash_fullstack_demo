import { useEffect, useState } from "react"
import axios from "axios"

function UserDashboard() {

  const [data, setData] = useState([])

  const token = localStorage.getItem("token")

  const user = JSON.parse(
    localStorage.getItem("user")
  )

  // ==========================
  // GET DATA
  // ==========================

  const getData = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/auth/data",
        {
          headers: {
            authorization: token
          }
        }
      )

      setData(res.data)

    } catch (err) {

      alert("No Permission")

    }
  }

  useEffect(() => {

    if (user.canView) {
      getData()
    }

  }, [])

  // ==========================
  // DELETE
  // ==========================

  const handleDelete = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/api/auth/delete/${id}`,
        {
          headers: {
            authorization: token
          }
        }
      )

      alert("Deleted")

      getData()

    } catch (err) {

      alert("Delete Not Allowed")

    }
  }

  // ==========================
  // EDIT
  // ==========================

  const handleEdit = async (id) => {

    try {

      await axios.put(
        `http://localhost:5000/api/auth/edit/${id}`,
        {},
        {
          headers: {
            authorization: token
          }
        }
      )

      alert("Edited")

    } catch (err) {

      alert("Edit Not Allowed")

    }
  }

  return (

    <div style={{ padding: "20px" }}>

      <h2>User Panel</h2>

      {/* ==========================
          PERMISSION LINK
      ========================== */}

      <button>
        Permissions
      </button>

      <hr />

      {/* ==========================
          VIEW PERMISSION
      ========================== */}

      {user.canView ? (

        <table border="1" cellPadding="10">

          <thead>

            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {data.map(item => (

              <tr key={item.id}>

                <td>{item.id}</td>

                <td>{item.name}</td>

                <td>

                  {/* ==========================
                      EDIT PERMISSION
                  ========================== */}

                  {user.canEdit ? (
                    <>
                      <button
                        onClick={() =>
                          handleEdit(item.id)
                        }
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          handleDelete(item.id)
                        }
                      >
                        Delete
                      </button>
                    </>
                  ) : (
                    <>
                      <button disabled>
                        Edit
                      </button>

                      <button disabled>
                        Delete
                      </button>
                    </>
                  )}

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      ) : (

        <h3>
          No Permission To View Data
        </h3>

      )}

    </div>
  )
}

export default UserDashboard