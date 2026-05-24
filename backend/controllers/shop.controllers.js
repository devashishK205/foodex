import Shop from "../models/shop.model.js";
import User from "../models/user.model.js";
import Item from "../models/item.model.js";
import uploadOnCloudinary from "../utils/cloudinary.js";

export const createEditShop = async (req, res) => {
    try {
        console.log("Creating/editing shop for user:", req.userId);
        const { name, city, state, address } = req.body;
        
        if (!name || !city || !state || !address) {
            return res.status(400).json({ message: "All fields (name, city, state, address) are required" });
        }

        let image;
        if (req.file) {
            console.log("Uploading image:", req.file.path);
            image = await uploadOnCloudinary(req.file.path);
            if (!image) {
                return res.status(500).json({ message: "Failed to upload image to Cloudinary" });
            }
            console.log("Image uploaded:", image);
        }

        let shop = await Shop.findOne({ owner: req.userId });
        console.log("Existing shop check result:", shop ? "Found" : "Not found");

        if (!shop) {
            console.log("Creating new shop");
            if (!image) {
                return res.status(400).json({ message: "Image is required for creating a new shop" });
            }
            shop = await Shop.create({
                name, city, state, address, owner: req.userId, image
            });
        } else {
            console.log("Updating existing shop:", shop._id);
            shop.name = name;
            shop.city = city;
            shop.state = state;
            shop.address = address;
            if (image) {
                shop.image = image;
            }
            await shop.save();
        }

        console.log("Populating shop with owner");
        await shop.populate("owner");
        console.log("Shop processed successfully");

        return res.status(201).json(shop);
    } catch (error) {
        console.error("Create/Edit shop error:", error);
        return res.status(500).json({ message: `Create/Edit shop error: ${error.message || error}` });
    }
};



export const getMyShop = async (req, res) => {
    try {
        const shop = await Shop.findOne({ owner: req.userId }).populate("owner items")

        if (!shop) {
            return res.status(200).json(null)
        }

        return res.status(200).json(shop)
    } catch (error) {
        return res.status(500).json({ message: `Get my shop error: ${error.message || error}` })
    }
}


export const getAllShops = async (req, res) => {
    try {
        const shops = await Shop.find({}).populate("owner").sort({ createdAt: -1 })

        return res.status(200).json({ shops })
    } catch (error) {
        return res.status(500).json({ message: `Get all shops error: ${error.message}` })
    }
}
