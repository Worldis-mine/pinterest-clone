import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function CreatePin() {
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleCreate = async () => {
    if (!title || !image) {
      alert("Title and Image URL are required");
      return;
    }

    try {
      setLoading(true);

      // 🔥 token automatically attached via axios interceptor
      await API.post("/pins", {
        title,
        image,
        description,
      });

      alert("Pin created successfully!");
      navigate("/");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Failed to create pin");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Pin</h2>

        <input
          placeholder="Title"
          style={styles.input}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Image URL"
          style={styles.input}
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <textarea
          placeholder="Description"
          style={styles.textarea}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          style={{
            ...styles.button,
            opacity: loading ? 0.6 : 1,
            cursor: loading ? "not-allowed" : "pointer",
          }}
          onClick={handleCreate}
          disabled={loading}
        >
          {loading ? "Uploading..." : "Upload Pin"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    justifyContent: "center",
    padding: "40px",
  },
  card: {
    background: "white",
    padding: "30px",
    borderRadius: "12px",
    width: "400px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "8px",
    border: "1px solid #ddd",
  },
  textarea: {
    width: "100%",
    padding: "10px",
    height: "80px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    marginBottom: "10px",
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "black",
    color: "white",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
  },
};