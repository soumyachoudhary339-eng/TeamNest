import mongoose from "mongoose";
import bcrypt from "bcrypt"
const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email address is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      // Password tabhi required hoga jab user normal email/password se signup kare (Google/SSO ke liye optional)
      required: function () {
        return this.authProvider === "local";
      },
      minlength: 6,
      select: false, // Queries mein default password hide rakhne ke liye
    },
    role: {
      type: String,
      enum: ["employee", "admin"],
      default: "employee", // Default role employee rahega
    },
    authProvider: {
      type: String,
      enum: ["local", "google", "sso"],
      default: "local",
    },
    agreedToTerms: {
      type: Boolean,
      required: true,
      default: false,
    },
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  // Agar password modify nahi hua ya Google/SSO user hai jiska password nahi hai
  if (!this.isModified("password") || !this.password) {
    return ;
  }

  this.password = await bcrypt.hash(this.password, 10);
  
});

// Login ke time entered password aur hashed password compare karne ke liye
userSchema.methods.comparepass = async function (password) {
  if (!this.password) return false;
  return bcrypt.compare(password, this.password);
};

const userModel = mongoose.model("User", userSchema);

export default userModel;