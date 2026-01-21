import { useEffect, useState, useContext } from "react";
import { getArticles, deleteArticle } from "../services/articleService";
import Card from "../components/Card";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const data = await getArticles();
        setArticles(data);
      } catch (err) {
        alert("Failed to load articles");
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this article?")) return;

    try {
      await deleteArticle(id);
      setArticles(articles.filter((a) => a._id !== id));
    } catch (err) {
      alert("Delete failed");
    }
  };

  if (loading) {
    return (
      <div className="page">
        <h2>Loading articles...</h2>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        <h1 style={{ marginBottom: "20px" }}>Articles</h1>

        {articles.length === 0 ? (
          <p>No articles found.</p>
        ) : (
          <div className="grid">
            {articles.map((article) => (
              <Card key={article._id} title={article.title}>
                <p>
                  {article.summary
                    ? article.summary
                    : article.content.slice(0, 80) + "..."}
                </p>

                <small>
                  By {article.createdBy?.email}
                </small>

                <div style={{ marginTop: "10px", display: "flex", gap: "8px" }}>
                  {(user.role === "admin" ||
                    user._id === article.createdBy?._id) && (
                    <button
                      onClick={() => navigate(`/edit/${article._id}`)}
                    >
                      Edit
                    </button>
                  )}

                  {user.role === "admin" && (
                    <button
                      onClick={() => handleDelete(article._id)}
                      style={{ background: "crimson", color: "white" }}
                    >
                      Delete
                    </button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
