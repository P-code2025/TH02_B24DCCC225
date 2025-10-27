import { Routes, Route, Link } from "react-router-dom";
import Ungdungthoitiet from "./components/Ungdungthoitiet";
import Danhsachsinhvien from "./components/Danhsachsinhvien";
import Xemtintuc from "./components/Xemtintuc";
export default function App() {
  return (
    // prettier-ignore
    <div style={{ padding: "20px" }}>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/weather" style={{ marginRight: "10px" }}>Bai01</Link>
        <Link to="/students" style={{ marginRight: "10px" }}>Bai02</Link>
        <Link to="/news" style={{ marginRight: "10px" }}>Bai03</Link>
      </nav>

      <Routes>
        <Route path="/weather" element={<Ungdungthoitiet />} />
        <Route path="/students/*" element={<Danhsachsinhvien />} />
        <Route path="/news" element={<Xemtintuc />} />
      </Routes>
    </div>
  );
}
