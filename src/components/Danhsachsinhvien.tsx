import { useEffect, useState } from "react";
import axios from "axios";
import { Routes, Route, Link, useParams } from "react-router-dom";

interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
}

function StudentDetail({ students }: { students: Student[] }) {
  const { id } = useParams();
  const student = students.find((s) => s.id === Number(id));

  if (!student) return <p>Không tìm thấy sinh viên.</p>;

  return (
    <div>
      <h3>Chi tiết sinh viên</h3>
      <p>
        <strong>Họ tên:</strong> {student.name}
      </p>
      <p>
        <strong>Email:</strong> {student.email}
      </p>
      <p>
        <strong>Điện thoại:</strong> {student.phone}
      </p>
      <p>
        <strong>Website:</strong> {student.website}
      </p>
      <Link to="..">Quay lại</Link>
    </div>
  );
}

export default function Danhsachsinhvien() {
  const [students, setStudents] = useState<Student[]>([]);

  useEffect(() => {
    axios
      .get<Student[]>("https://jsonplaceholder.typicode.com/users")
      .then((res) => setStudents(res.data));
  }, []);

  return (
    <div>
      <h2>Bài 2: Danh sách sinh viên</h2>
      <Routes>
        <Route
          index
          element={
            <ul>
              {students.map((s) => (
                <li key={s.id} style={{ marginBottom: "10px" }}>
                  <span>
                    <strong>{s.name}</strong> - {s.email}
                  </span>{" "}
                  {/* Nút Chi tiết */}
                  <Link
                    to={`${s.id}`}
                    style={{
                      marginLeft: "10px",
                      padding: "4px 8px",
                      color: "blue",
                      borderRadius: "4px",
                      border: "1px solid blue",
                      textDecoration: "none",
                    }}
                  >
                    Chi tiết
                  </Link>
                </li>
              ))}
            </ul>
          }
        />
        <Route path=":id" element={<StudentDetail students={students} />} />
      </Routes>
    </div>
  );
}
