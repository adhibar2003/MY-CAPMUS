import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    role: {
      type: String,
      enum: [
        "STUDENT",
        "FACULTY",
        "ADMIN",
        "SECURITY",
        "LIFT_OPERATOR",
        "CLEANING_STAFF",
        "MESS_ADMIN",
        "FOOD_COURT_ADMIN",
      ],
      default: "STUDENT",
    },

    department: {
      type: String,
      default: null,
    },

    year: {
      type: Number,
      default: null,
    },

    studentId: {
      type: String,
      default: null,
    },

    phone: {
      type: String,
      default: null,
    },

    profileImage: {
      type: String,
      default: null,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);

export default User;