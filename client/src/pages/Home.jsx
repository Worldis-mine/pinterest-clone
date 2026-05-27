import { useEffect, useState } from "react";
import Masonry from "react-masonry-css";
import API from "../services/api";
import { Link } from "react-router-dom";

export default function Home() {
  const [pins, setPins] = useState([]);
  const [filteredPins, setFilteredPins] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchPins = async () => {
    try {
      const res = await API.get("/pins");
      setPins(res.data);
      setFilteredPins(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadPins = async () => {
      await fetchPins();
    };

    loadPins();
  }, []);

  const handleSearch = (text) => {
    setSearch(text);

    const filtered = pins.filter((pin) =>
      pin.title.toLowerCase().includes(text.toLowerCase())
    );

    setFilteredPins(filtered);
  };

  const breakpointColumnsObj = {
    default: 4,
    1100: 3,
    700: 2,
    500: 1,
  };

  if (loading) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "40px" }}>
        Loading Pins...
      </h2>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Pinterest Feed</h1>

      {/* SEARCH BAR */}
      <div style={styles.searchBox}>
        <input
          type="text"
          placeholder="Search pins..."
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          style={styles.searchInput}
        />
      </div>

      {/* MASONRY GRID */}
      <Masonry
        breakpointCols={breakpointColumnsObj}
        className="my-masonry-grid"
        columnClassName="my-masonry-grid_column"
      >
        {filteredPins.map((pin) => (
          <Link
            to={`/pin/${pin._id}`}
            key={pin._id}
            style={{ textDecoration: "none" }}
          >
            <div style={styles.card}>
              <img src={pin.image} alt={pin.title} style={styles.image} />

              <div style={styles.overlay}>
                <h3 style={styles.title}>{pin.title}</h3>

                <p style={styles.user}>
                  by {pin.user?.username || "Unknown"}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </Masonry>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    background: "#f5f5f5",
    minHeight: "100vh",
  },

  heading: {
    textAlign: "center",
    marginBottom: "20px",
    fontSize: "42px",
    fontWeight: "700",
  },

  searchBox: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "20px",
  },

  searchInput: {
    width: "60%",
    padding: "12px",
    borderRadius: "25px",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "16px",
  },

  card: {
    borderRadius: "16px",
    overflow: "hidden",
    marginBottom: "16px",
    background: "white",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
    transition: "0.3s",
    cursor: "pointer",
  },

  image: {
    width: "100%",
    display: "block",
  },

  overlay: {
    padding: "14px",
  },

  title: {
    color: "#111",
    marginBottom: "8px",
  },

  user: {
    color: "gray",
    fontSize: "14px",
  },
};