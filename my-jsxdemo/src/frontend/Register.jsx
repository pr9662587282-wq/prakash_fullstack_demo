import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

function Register() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    fullname: "",
    email: "",
    password: "",
    city: "",
    number: "",
    role: "user"
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      await axios.post("http://localhost:5000/api/auth/register", form)

      alert("Register successful 👍")

      // redirect to login page
      navigate("/login")

    } catch (err) {
      console.log(err)
      alert("Register failed ❌")
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Register Page</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="fullname"
          placeholder="Full Name"
          value={form.fullname}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="number"
          placeholder="Phone Number"
          value={form.number}
          onChange={handleChange}
        />
        <br /><br />

        {/* ROLE SELECTION */}
        <label>
          <input
            type="radio"
            name="role"
            value="user"
            checked={form.role === "user"}
            onChange={handleChange}
          />
          User
        </label>

        <label style={{ marginLeft: "10px" }}>
          <input
            type="radio"
            name="role"
            value="admin"
            checked={form.role === "admin"}
            onChange={handleChange}
          />
          Admin
        </label>

        <br /><br />

        <button type="submit">Register</button>

      </form>
    </div>
  )
}

export default Register