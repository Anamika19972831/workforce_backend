const mongoose = require("mongoose")

const workOrderSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true,
        maxlength: 150,
    },

    description: {
        type: String,
        trim: true,
        maxlength: 1000,
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null,
    },

    priority: {
        type: String,
        enum: ["low", "medium", "high", "urgent"],
        default: "medium",
    },

    status: {
        type: String,
        enum: [
            "pending",
            "assigned",
            "accepted",
            "in_progress",
            "completed",
            "rejected",
            "cancelled",
        ],
        default: "pending",
    },

    dueDate: {
        type: Date,
        default: null,
    },

    location: {
        address: {
            type: String,
            trim: true,
        },

        latitude: {
            type: Number,
        },

        longitude: {
            type: Number,
        },
    },
    acceptedAt: {
        type: Date,
        default: null,
    },

    startedAt: {
        type: Date,
        default: null,
    },

    completedAt: {
        type: Date,
        default: null,
    },

}, {
    timestamps: true,

    toJSON: {
        virtuals: true,
        transform: (doc, ret) => {
            ret.id = ret._id.toString();
            delete ret._id;
            delete ret.__v;

            return ret;
        },
    },
})

const WorkOrder = mongoose.model("WorkOrder", workOrderSchema)
module.exports = WorkOrder