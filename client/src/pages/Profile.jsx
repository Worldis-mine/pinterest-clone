import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Masonry from "react-masonry-css";
import API from "../services/api";

export default function Profile() {
  const { id } = useParams();

  const [user, setUser] = useState(null);
  const [pins, setPins] = useState([]);

  const fetchProfile = async () => {
    try {
      const res = await API.get(`/users/${id}`);

      setUser(res.data.user);
      setPins(res.data.pins);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    const loadProfile = async () => {
      await fetchProfile();
    };

    loadProfile();
  }, []);

  const breakpointColumnsObj = {
    default: 4,
    1100: 3,
    700: 2,
    500: 1,
  };

  if (!user) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        Loading Profile...
      </h2>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.avatar}>
          {user.username.charAt(0).toUpperCase()}
        </div>

        <h1>{user.username}</h1>

        <p style={styles.email}>{user.email}</p>

        <h3>{pins.length} Pins</h3>
      </div>

      <Masonry
        breakpointCols={breakpointColumnsObj}
        className="my-masonry-grid"
        columnClassName="my-masonry-grid_column"
      >
        {pins.map((pin) => (
          <Link
            to={`/pin/${pin._id}`}
            key={pin._id}
            style={{ textDecoration: "none" }}
          >
            <div style={styles.card}>
              <img
                src={pin.image}
                alt={pin.title}
                style={styles.image}
              />

              <div style={styles.overlay}>
                <h3>{pin.title}</h3>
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
    padding: "30px",
    background: "#f5f5f5",
    minHeight: "100vh",
  },

  header: {
    textAlign: "center",
    marginBottom: "40px",
  },

  avatar: {
    width: "110px",
    height: "110px",
    borderRadius: "50%",
    background: "#e60023",
    color: "white",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "42px",
    fontWeight: "bold",
    margin: "0 auto 20px",
  },

  email: {
    color: "gray",
  },

  card: {
    background: "white",
    borderRadius: "18px",
    overflow: "hidden",
    marginBottom: "16px",
    boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
  },

  image: {
    width: "100%",
    display: "block",
  },

  overlay: {
    padding: "14px",
  },
};