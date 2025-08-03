import { useContext } from "react";
import { AuthContext } from "../context/authContext";

export default function Profile() {
  const { user } = useContext(AuthContext);

  if (!user)
    return (
      <div className="text-center mt-10 text-gray-500">Loading user...</div>
    );

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded-lg shadow-md mt-10">
      <h2 className="text-2xl font-bold mb-4">Welcome, {user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Bio: {user.bio || "No bio yet"}</p>
    </div>
  );
}
