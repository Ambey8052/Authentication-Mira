import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: String,
        password: String,
        email: String,
        profileImg: String,
        createdAt:{
            type:Date,
            default: Date.now
        }
    }
);

export const User = mongoose.model("User",userSchema)