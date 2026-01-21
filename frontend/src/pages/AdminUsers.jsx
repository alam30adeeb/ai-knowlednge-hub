import { useEffect, useState } from "react";
import api from "../services/api";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get("/admin/users").then((res) => setUsers(res.data));
  }, []);

  return (
    <div className="page">
      <div className="container">
        <h1>Users</h1>

        {users.map((u) => (
          <div key={u._id} className="card">
            <p>{u.email}</p>
            <small>{u.role}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
