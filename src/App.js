import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const colors = [
    "#EEF2FF",
    "#ECFDF5",
    "#FEF3C7",
    "#FCE7F3",
    "#E0F2FE",
    "#F3E8FF",
    "#FFE4E6",
    "#DCFCE7",
    "#FFF7ED"
  ];

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=9")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch posts");
        return res.json();
      })
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="app">
      <header className="header">
        <h1>Post Explorer</h1>
        <p>React API Demo with Professional UI</p>
      </header>

      <main className="container">
        {loading && (
          <div className="grid">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="card skeleton"></div>
            ))}
          </div>
        )}

        {error && <div className="error-box">Error: {error}</div>}

        {!loading && !error && (
          <div className="grid">
            {posts.map((post, index) => (
              <div
                key={post.id}
                className="card"
                style={{ backgroundColor: colors[index % colors.length] }}
              >
                <h3>{post.title}</h3>
                <p>{post.body}</p>
                <button className="btn">Read More</button>
              </div>
            ))}
          </div>
        )}
      </main>

      <footer className="footer">
        © 2026 React Demo App
      </footer>
    </div>
  );
}

export default App;