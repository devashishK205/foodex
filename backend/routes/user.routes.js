import express from 'express'

import { getCurrentUser, getDeliveryBoys } from '../controllers/user.controllers.js'
import isAuth from '../middlerwares/isAuth.js'

const userRouter=express.Router()

userRouter.get("/current",isAuth,getCurrentUser)
userRouter.get("/delivery-boys", isAuth, getDeliveryBoys)

export default userRouter