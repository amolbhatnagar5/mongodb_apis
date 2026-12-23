
const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({

    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    order_number: {
        type: String,
        unique: true
    },

    products: [
        {
            product_id: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product",
                required: true
            },

            quantity: {
                type: Number,
                required: true,
                min: 1
            },

            price: {
                type: Number,
                required: true,
                min: 0
            },

            subtotal: {
                type: Number,
                required: true,
                min: 0
            }
        }
    ],

    total_amount: {
        type: Number,
        required: true,
        min: 0
    },

    payment_method: {
        type: String,
        enum: ["COD", "ONLINE"],
        default: "COD"
    },

    payment_status: {
        type: String,
        enum: ["PENDING", "PAID", "FAILED", "REFUNDED"],
        default: "PENDING"
    },

    order_status: {
        type: String,
        enum: [
            "PLACED",
            "CONFIRMED",
            "PROCESSING",
            "SHIPPED",
            "DELIVERED",
            "CANCELLED"
        ],
        default: "PLACED"
    },

    shipping_address: {
        name: { type: String, required: true },
        mobile: { type: String, required: true },
        address: { type: String, required: true },
        city: { type: String, required: true },
        state: { type: String, required: true },
        pincode: { type: String, required: true }
    }

}, { timestamps: true });

module.exports = mongoose.model("Order", OrderSchema);
