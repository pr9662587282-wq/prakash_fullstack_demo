import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

function Login() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    email: "",
    password: ""
  })

  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      )

      const { token, user } = res.data

      // 🔐 TOKEN SAVE (IMPORTANT)
      localStorage.setItem("token", token)
      localStorage.setItem("role", user.role)
      localStorage.setItem("email", user.email)

      // set axios default header for future API calls
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`

      // redirect based on role
      if (user.role === "admin") {
        navigate("/admin")
      } else {
        navigate("/user")
      }

    } catch (err) {
      console.log(err)
      alert(err.response?.data?.message || "Login failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Login Page</h2>

      <form onSubmit={handleLogin}>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={form.password}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

      </form>
    </div>
  )
}

export default Login