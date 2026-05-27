import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";

export default function PinDetail() {
  const { id } = useParams();

  const [pin, setPin] = useState(null);

  useEffect(() => {
    const fetchPin = async () => {
      try {
        const res = await API.get(`/pins/${id}`);

        setPin(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchPin();
  }, [id]);

  if (!pin) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        Loading...
      </h2>
    );
  }

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <div style={styles.imageSection}>
          <img
            src={pin.image}
            alt={pin.title}
            style={styles.image}
          />
        </div>

        <div style={styles.content}>
          <h1 style={styles.title}>
            {pin.title}
          </h1>

          <p style={styles.description}>
            {pin.description}
          </p>

          <div style={styles.userBox}>
            <div style={styles.avatar}>
              {pin.user?.username?.charAt(0).toUpperCase()}
            </div>

            <div>
              <Link
                to={`/profile/${pin.user?._id}`}
                style={{
                  textDecoration: "none",
                  color: "black",
                }}
              >
                <h3 style={styles.username}>
                  {pin.user?.username || "Unknown"}
                </h3>
              </Link>

              <p style={styles.subtext}>
                Content Creator
              </p>
            </div>
          </div>

          
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    background: "#efefef",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px 20px",
  },

  card: {
    background: "white",
    width: "100%",
    maxWidth: "1100px",
    borderRadius: "24px",
    overflow: "hidden",
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    boxShadow: "0 10px 40px rgba(0,0,0,0.12)",
  },

  imageSection: {
    background: "#ddd",
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },

  content: {
    padding: "40px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },

  title: {
    fontSize: "38px",
    marginBottom: "20px",
    color: "#111",
  },

  description: {
    fontSize: "18px",
    lineHeight: "1.7",
    color: "#444",
  },

  userBox: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    marginTop: "40px",
  },

  avatar: {
    width: "55px",
    height: "55px",
    borderRadius: "50%",
    background: "#e60023",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    fontSize: "22px",
  },

  username: {
    margin: 0,
  },

  subtext: {
    margin: 0,
    color: "gray",
  },

  saveBtn: {
    marginTop: "40px",
    padding: "14px",
    border: "none",
    borderRadius: "999px",
    background: "#e60023",
    color: "white",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
  },
};