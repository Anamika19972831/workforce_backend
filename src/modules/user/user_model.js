const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 100,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true,
            maxlength: 100,
        },

        password: {
            type: String,
            required: true,
            select: false,
        },

        phone: {
            type: String,
            trim: true,
            maxlength: 15,
        },

        department: {
            type: String,
            trim: true,
            maxlength: 100,
        },

        designation: {
            type: String,
            trim: true,
            maxlength: 100,
        },

        role: {
            type: String,
            enum: ["admin", "employee"],
            default: "employee",
        },

        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,

        toJSON: {
            virtuals: true,
            transform: (doc, ret) => {
                ret.id = ret._id.toString();

                delete ret._id;
                delete ret.__v;
                delete ret.password;

                return ret;
            },
        },
    }
);

const User = mongoose.model("User", userSchema);

module.exports = User;