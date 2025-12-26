import React, { useEffect, useState } from "react";
import API from "./api";

function Dashboard() {
  const [data, setData] = useState("");

  useEffect(() => {
    API.get("/Dashboard/admin") // Protected API
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        console.log(err);
        alert("Unauthorized! Please login");
        window.location.href = "/";
      });
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard (Protected)</h2>
      <p>{data}</p>
    </div>
  );
}

export default Dashboard;
