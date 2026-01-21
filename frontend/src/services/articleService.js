import api from "./api";

export const getArticles = async (page = 1) => {
  const res = await api.get(`/articles?page=${page}`);
  return res.data;
};

export const createArticle = async (articleData) => {
  const res = await api.post("/articles", articleData);
  return res.data;
};

export const deleteArticle = async (id) => {
  const res = await api.delete(`/articles/${id}`);
  return res.data;
};

