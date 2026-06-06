import express from "express"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import User from "../models/User.js"

const router = express.Router()




// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { fullname, email, password, city, number, role } = req.body

    const hash = await bcrypt.hash(password, 10)

    const user = await User.create({
      fullname,
      email,
      password: hash,
      city,
      number,
      role
    })

    res.json({ message: "User registered", user })
  } catch (err) {
    res.status(500).json(err)
  }
})

//const jwt = require("jsonwebtoken")

router.post("/login", async (req, res) => {

  const user = await User.findOne({
    email: req.body.email
  })

  if (!user) {
    return res.json({ message: "User not found" })
  }

  const token = jwt.sign(
    {
      id: user._id,
      canView: user.canView,
      canEdit: user.canEdit
    },
    "secretkey"
  )

  res.json({
    token,
    user
  })
})
// LOGIN
/*router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email })
    if (!user) return res.json({ message: "User not found" })

    const match = await bcrypt.compare(password, user.password)
    if (!match) return res.json({ message: "Wrong password" })

    const token = jwt.sign(
      { id: user._id, role: user.role, email: user.email },
      "secretkey",
      { expiresIn: "1h" }
    )

    res.json({ token, user })
  } catch (err) {
    res.status(500).json(err)
  }
})*/

const auth = (req, res, next) => {

  try {

    const token = req.headers.authorization

    if (!token) {

      return res.status(401).json({
        message: "No Token"
      })

    }
    const decoded = jwt.verify(
      token,
      "secretkey"
    )

    req.user = decoded

    next()

  } catch (err) {

    res.status(401).json({
      message: "Invalid Token"
    })

  }
}
const viewer = (req, res, next) => {

  if (!req.user.canView) {

    return res.status(403).json({
      message: "Viewer Permission Denied"
    })

  }

  next()
}

const editor = (req, res, next) => {

  if (!req.user.canEdit) {

    return res.status(403).json({
      message: "Editor Permission Denied"
    })

  }

  next()
}

// ===

// =======




/////////////////////
router.get("/users", async (req, res) => {
  try {
    const users = await User.find()
    res.json(users)
  } catch (err) {
    res.status(500).json(err)
  }
})

router.put("/permission/:id", async (req, res) => {
  try {
    const { canView, canEdit } = req.body

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { canView, canEdit },
      { new: true }
    )

    res.json(user)
  } catch (err) {
    res.status(500).json(err)
  }
})

router.get(
  "/data",
  auth,
  viewer,

  async (req, res) => {

    try {

      const users = await User.find()

      res.json(users)

    } catch (err) {

      res.status(500).json(err)

    }

  }
)

router.put(
  "/edit/:id",
  auth,
  editor,

  async (req, res) => {

    try {

      const updatedUser =
        await User.findByIdAndUpdate(
          req.params.id,
          req.body,
          { new: true }
        )

      res.json(updatedUser)

    } catch (err) {

      res.status(500).json(err)

    }

  }
)

router.delete(
  "/delete/:id",
  auth,
  editor,

  async (req, res) => {

    try {

      await User.findByIdAndDelete(
        req.params.id
      )

      res.json({
        message: "User Deleted"
      })

    } catch (err) {

      res.status(500).json(err)

    }

  }
)

export default router