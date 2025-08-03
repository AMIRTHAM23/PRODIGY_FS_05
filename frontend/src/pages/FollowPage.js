import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function FollowPage() {
  const token = localStorage.getItem("token");
  const [followers, setFollowers] = useState([]);
  const [following, setFollowing] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const f1 = await axios.get("http://localhost:5000/api/users/followers", {
          headers: { Authorization: token },
        });
        const f2 = await axios.get("http://localhost:5000/api/users/following", {
          headers: { Authorization: token },
        });
        setFollowers(f1.data);
        setFollowing(f2.data);
      } catch {
        toast.error("Failed to fetch followers/following");
      }
    };
    fetchData();
  }, []);

  return (
    <div className="max-w-2xl mx-auto mt-8 space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-2">Your Followers</h2>
        {followers.map((f) => (
          <div key={f._id} className="border p-2 rounded">{f.name}</div>
        ))}
      </div>
      <div>
        <h2 className="text-xl font-semibold mb-2">You Follow</h2>
        {following.map((f) => (
          <div key={f._id} className="border p-2 rounded">{f.name}</div>
        ))}
      </div>
    </div>
  );
}
