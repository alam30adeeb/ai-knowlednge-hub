import { useState } from "react";
import { createArticle } from "../services/articleService";
import { useNavigate } from "react-router-dom";

export default function CreateArticle() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!title || !content) {
      alert("Title and content are required");
      return;
    }

    try {
      setLoading(true);
      await createArticle({
        title,
        content,
        tags: tags.split(",").map((t) => t.trim())
      });
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create article");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="container">
        <h1>Create Article</h1>

        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: "100%", padding: "12px", marginBottom: "12px" }}
        />

        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={8}
          style={{ width: "100%", padding: "12px", marginBottom: "12px" }}
        />

        <input
          placeholder="Tags (comma separated)"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          style={{ width: "100%", padding: "12px", marginBottom: "12px" }}
        />

        <button onClick={handleSubmit} disabled={loading}>
          {loading ? "Creating..." : "Create Article"}
        </button>
      </div>
    </div>
  );
}
