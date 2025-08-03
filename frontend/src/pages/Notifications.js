import { useEffect, useState } from "react";
import axios from "axios";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchNotifications = async () => {
      const res = await axios.get("http://localhost:5000/api/users/notifications", {
        headers: { Authorization: token },
      });
      setNotifications(res.data);
    };
    fetchNotifications();
  }, []);

  return (
    <div className="max-w-xl mx-auto mt-10 space-y-3">
      <h2 className="text-2xl font-semibold mb-4">Notifications</h2>
      {notifications.map((n, i) => (
        <div key={i} className="bg-gray-100 p-3 rounded shadow-sm">
          <p>
            {n.type === "follow" && (
              <>
                <strong>{n.from?.name || "Someone"}</strong> followed you.
              </>
            )}
          </p>
        </div>
      ))}
    </div>
  );
}
