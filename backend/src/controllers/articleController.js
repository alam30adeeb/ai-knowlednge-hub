import Article from "../models/Article.js";

// CREATE
export const createArticle = async (req, res) => {
  const { title, content, tags } = req.body;

  if (!title || !content) {
    return res.status(400).json({ message: "Title and content required" });
  }

  const article = await Article.create({
    title,
    content,
    tags,
    createdBy: req.user._id
  });

  res.status(201).json(article);
};

// GET ALL (with pagination)
export const getArticles = async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = 5;
  const skip = (page - 1) * limit;

  const articles = await Article.find()
    .populate("createdBy", "email role")
    .limit(limit)
    .skip(skip)
    .sort({ createdAt: -1 });

  res.json(articles);
};

// GET ONE
export const getArticleById = async (req, res) => {
  const article = await Article.findById(req.params.id).populate(
    "createdBy",
    "email"
  );

  if (!article) {
    return res.status(404).json({ message: "Article not found" });
  }

  res.json(article);
};

// UPDATE (owner or admin)
export const updateArticle = async (req, res) => {
  const article = await Article.findById(req.params.id);

  if (!article) {
    return res.status(404).json({ message: "Article not found" });
  }

  if (
    article.createdBy.toString() !== req.user._id.toString() &&
    req.user.role !== "admin"
  ) {
    return res.status(403).json({ message: "Not allowed" });
  }

  article.title = req.body.title || article.title;
  article.content = req.body.content || article.content;
  article.tags = req.body.tags || article.tags;

  const updated = await article.save();
  res.json(updated);
};

// DELETE (admin only)
export const deleteArticle = async (req, res) => {
  await Article.findByIdAndDelete(req.params.id);
  res.json({ message: "Article deleted" });
};
