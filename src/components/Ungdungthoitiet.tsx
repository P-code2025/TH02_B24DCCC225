import { useState } from "react";
import axios from "axios";

interface WeatherData {
  current_condition: {
    temp_C: string;
    weatherDesc: { value: string }[];
  }[];
}

export default function Ungdungthoitiet() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState("");

  const getWeather = async () => {
    try {
      const res = await axios.get<WeatherData>(
        `https://wttr.in/${city}?format=j1`
      );
      setWeather(res.data);
      setError("");
    } catch {
      setError("Không lấy được dữ liệu thời tiết.");
    }
  };

  return (
    <div>
      <h2>Bài 1: Ứng dụng thời tiết</h2>
      <input
        type="text"
        placeholder="Nhập tên thành phố..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={getWeather}>Xem thời tiết</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {weather && (
        <div style={{ marginTop: "20px" }}>
          <p>
            <strong>Nhiệt độ:</strong> {weather.current_condition[0].temp_C}°C
          </p>
          <p>
            <strong>Tình trạng:</strong>{" "}
            {weather.current_condition[0].weatherDesc[0].value}
          </p>
        </div>
      )}
    </div>
  );
}
