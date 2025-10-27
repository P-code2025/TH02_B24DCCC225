import { useEffect, useState } from "react";
import axios from "axios";

interface Article {
  id: number;
  title: string;
  summary: string;
  url: string;
  image_url: string;
  published_at: string;
}

export default function Xemtintuc() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [selected, setSelected] = useState<Article | null>(null);

  useEffect(() => {
    axios
      .get("https://api.spaceflightnewsapi.net/v4/articles?limit=10")
      .then((res) => setArticles(res.data.results))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div
      style={{
        display: "flex",
        gap: 20,
        padding: 20,
        fontFamily: "Segoe UI",
      }}
    >
      {/* Danh sách bài */}
      <div style={{ flex: 1, maxWidth: 700 }}>
        <h2 style={{ borderBottom: "3px solid #b30000", paddingBottom: 8 }}>
          NEWS HEADLINES
        </h2>

        {articles.map((a) => (
          <div
            key={a.id}
            onClick={() => setSelected(a)}
            style={{
              display: "flex",
              borderBottom: "1px solid #ccc",
              padding: "15px 0",
              cursor: "pointer",
            }}
          >
            {a.image_url && (
              <img
                src={a.image_url}
                alt={a.title}
                style={{
                  width: 120,
                  height: 80,
                  objectFit: "cover",
                  marginRight: 15,
                  borderRadius: 4,
                }}
              />
            )}

            <div>
              <p style={{ color: "#000", fontWeight: "bold", margin: 0 }}>
                {a.title}
              </p>
              <p style={{ fontSize: 13, color: "#888", margin: "5px 0" }}>
                {new Date(a.published_at).toLocaleDateString()}
              </p>
              <p style={{ fontSize: 14, color: "#333", margin: 0 }}>
                {a.summary}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Chi tiết bài được chọn */}
      <div
        style={{
          flex: 1,
          marginTop: 30,
          borderLeft: "1px solid #ccc",
          paddingLeft: 20,
          minHeight: "100vh",
        }}
      >
        {selected ? (
          <div>
            <h3>{selected.title}</h3>
            {selected.image_url && (
              <img
                src={selected.image_url}
                alt={selected.title}
                style={{ width: "100%", borderRadius: 6 }}
              />
            )}
            <p style={{ color: "#888", fontSize: 13 }}>
              🕒 {new Date(selected.published_at).toLocaleDateString()}
            </p>
            <p style={{ lineHeight: 1.6 }}>{selected.summary}</p>
            <a
              href={selected.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#b30000" }}
            >
              Đọc bài gốc
            </a>
          </div>
        ) : (
          <p style={{ color: "#666" }}>Xem chi tiết</p>
        )}
      </div>
    </div>
  );
}
