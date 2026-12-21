import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: [true, "Please Provide your full name"],
            trim: true,
            minLength: [3, "Name must be at Least 3 characters"],
            maxLength: [50, "Name is too large"],
        },
        email:{
            type: String,
            required: [true, "Please provide your email"],
            unique: true,
            lowercase: true,
            trim: true,
            match: [
                /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
                "Please provide a valid email",
            ],
        },
        password: {
            type: String,
            required: [true, "Please provide a password"],
            minLength: [8, "Password must be at least 8 characters"],
        },
        avatar: {
            type: String,
            default: "https://res.cloudinary.com/dxjzqgk6f/image/upload/v1690919825/avatar/default-avatar_ow0v7r.png",  
        }, 
    },
    {
        timestamps: true,
    }
);



const User = mongoose.model("User", userSchema);

export default User;