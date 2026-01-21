import express from "express";
import {
  createArticle,
  getArticles,
  getArticleById,
  updateArticle,
  deleteArticle
} from "../controllers/articleController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createArticle);
router.get("/", protect, getArticles);
router.get("/:id", protect, getArticleById);
router.put("/:id", protect, updateArticle);
router.delete("/:id", protect, adminOnly, deleteArticle);

export default router;
