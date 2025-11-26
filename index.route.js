 import {Router} from "express";
import categoryRoutes from "./category.route.js";
 

const router = Router();

router.use('/category', categoryRoutes);
 

export default router;
