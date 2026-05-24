import express from 'express'

import isAuth from '../middlerwares/isAuth.js'
import { addItem, updateItem, deleteItem, getAllItems, getAllFoodItems } from '../controllers/item.controllers.js'
import { upload } from '../middlerwares/multer.js'

const itemRouter = express.Router()



itemRouter.post("/add-item", isAuth, upload.single("image"), addItem)
itemRouter.put("/update-item", isAuth, upload.single("image"), updateItem)
itemRouter.delete("/delete-item", isAuth, deleteItem)
itemRouter.get("/get-all-items", isAuth, getAllItems)
itemRouter.get("/get-all-food-items", getAllFoodItems)
itemRouter.post("/edit-item/:itemId", isAuth, upload.single("image"), updateItem)


export default itemRouter