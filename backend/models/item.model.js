import mongoose from "mongoose";


const itemSchema=new mongoose.Schema({
     name:{
        type:String,
        required:true
    },
    image:{
           type:String,
           required:true
    },
    shop:{
     type:mongoose.Schema.Types.ObjectId,
     ref:"shop"
    },
    category:{
        type:String,
        enum:["Pizza",
        "Burger",
        "Biryani",
        "Chinese",
        "North Indian",
        "South Indian",
        "Fast Food",
        "Dessert",
        "Beverages",
        "Sandwich",
        "Pasta",
        "Salad",
        "other"

        ],required:true
    },
    price:{
        type:Number,
        min:0,
        required:true
    },
    type:{
        foodType:{
            type:String,
            enum:["veg","non-veg"],
            required:true
        }
    }
},{timestamps:true})

const Item=mongoose.model("Item",itemSchema)
export default Item