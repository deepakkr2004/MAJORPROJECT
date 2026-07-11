const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({

    title: {
        type: String,
        require: true,
    },
    description: String,
    image: {
        type: String,
        default: "https://www.khaosok.com/wp-content/uploads/2016/07/CoconutPalm.jpg",
        set: (v) => v === "" ? "https://www.khaosok.com/wp-content/uploads/2016/07/CoconutPalm.jpg" : v,
    },
    price: Number,
    location: String,
    country: String,
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;