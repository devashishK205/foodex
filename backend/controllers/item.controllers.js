import Item from "../models/item.model.js";
import Shop from "../models/shop.model.js";
import uploadOnCloudinary from "../utils/cloudinary.js";

export const addItem = async (req, res) => {
    try {
        const { name, category, foodType, price } = req.body
        let image;
        if (req.file) {
            image = await uploadOnCloudinary(req.file.path)
        }
        const shop = await Shop.findOne({ owner: req.userId })
        if (!shop) {
            return res.status(400).json({ message: "shop not found" })
        }
        const item = await Item.create({
            name, category, type: { foodType: foodType.toLowerCase() }, price, shop: shop._id, image
        })

        // Add item to shop's items array
        await Shop.findByIdAndUpdate(shop._id, {
            $push: { items: item._id }
        });

        return res.status(200).json(item)
    } catch (error) {
        return res.status(500).json({ message: `add item error ${error}` })
    }
}


export const updateItem = async (req, res) => {
    try {
        const { itemId, name, category, foodType, price } = req.body;
        let image;
        if (req.file) {
            image = await uploadOnCloudinary(req.file.path);
        }

        // Verify the item belongs to the user's shop
        const shop = await Shop.findOne({ owner: req.userId });
        if (!shop) {
            return res.status(400).json({ message: "Shop not found" });
        }

        const item = await Item.findOneAndUpdate(
            { _id: itemId, shop: shop._id },
            {
                name,
                category,
                type: { foodType: foodType.toLowerCase() },
                price,
                ...(image && { image })
            },
            { new: true }
        );

        if (!item) {
            return res.status(404).json({ message: "Item not found or doesn't belong to your shop" });
        }

        return res.status(200).json(item);
    } catch (error) {
        return res.status(500).json({ message: `Update item error: ${error.message}` });
    }
};

export const deleteItem = async (req, res) => {
    try {
        const { itemId } = req.body;

        // Verify the item belongs to the user's shop
        const shop = await Shop.findOne({ owner: req.userId });
        if (!shop) {
            return res.status(400).json({ message: "Shop not found" });
        }

        const item = await Item.findOneAndDelete({ _id: itemId, shop: shop._id });

        if (!item) {
            return res.status(404).json({ message: "Item not found or doesn't belong to your shop" });
        }

        // Remove item from shop's items array
        await Shop.findByIdAndUpdate(shop._id, {
            $pull: { items: itemId }
        });

        return res.status(200).json({ message: "Item deleted successfully" });
    } catch (error) {
        return res.status(500).json({ message: `Delete item error: ${error.message}` });
    }
};

export const getAllItems = async (req, res) => {
    try {
        // Find the user's shop
        const shop = await Shop.findOne({ owner: req.userId });
        if (!shop) {
            return res.status(400).json({ message: "Shop not found" });
        }

        // Get all items for this shop
        const items = await Item.find({ shop: shop._id }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: items.length,
            items: items
        });
    } catch (error) {
        return res.status(500).json({ message: `Get items error: ${error.message}` });
    }
};

export const getAllFoodItems = async (req, res) => {
    try {
        // Get all items from all shops with shop information populated
        const items = await Item.find({})
            .populate('shop', 'name city image')
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: items.length,
            items: items
        });
    } catch (error) {
        return res.status(500).json({ message: `Get food items error: ${error.message}` });
    }
};

