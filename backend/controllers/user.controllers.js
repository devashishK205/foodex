import User from "../models/user.model.js"

export const getCurrentUser=async(req,res)=>{
try {
    const userId=req.userId
    if (!userId) {
        return res.status(400).json({message:"userId is not found"})
    }
    const user=await User.findById(userId)
    if (!user) {
        return res.status(400).json({message:"userId is not found"})
    }
    return res.status(200).json(user)
} catch (error) {
    return res.status(500).json({message:`get current user error${error}`})
}
}

export const getDeliveryBoys = async (req, res) => {
    try {
        const deliveryBoys = await User.find({ role: "deliveryboy" }).select("fullName mobile email");
        return res.status(200).json(deliveryBoys);
    } catch (error) {
        console.error("Get delivery boys error:", error);
        return res.status(500).json({ message: "Failed to fetch delivery boys" });
    }
};