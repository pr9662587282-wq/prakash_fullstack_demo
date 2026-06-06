import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
  fullname: String,
  email: String,
  password: String,
  city: String,
  number: String,
  role: String,

   // NEW PERMISSIONS

  canView: { type: Boolean, default: false },
  canEdit: { type: Boolean, default: false }

})

export default mongoose.model("User", userSchema)