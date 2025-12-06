import { Router } from "express";
import {
  createProductsHandler,
  getProductsHandler,
  updateProductsHandler,
} from "../controllers/products";

const router = Router();

router.post("/", createProductsHandler);
router.get("/", createProductsHandler);
router.put("/:id/product", updateProductsHandler);

export default router;
