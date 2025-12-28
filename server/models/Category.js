const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
    name : {
        type : String,
        required : true,
    },
    description : {
        type : String,
    },
    category:{
        type:String,
    },
    courses : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "Course",
        },
    ]
});

module.exports = mongoose.model("Category", categorySchema);