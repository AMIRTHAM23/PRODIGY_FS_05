import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between">
      <h1 className="font-bold text-xl">SocialApp</h1>
      <div className="space-x-4">
        <Link to="/">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/create">Create</Link>
        <Link to="/feed">Feed</Link>
<Link to="/followers">Followers</Link>
<Link to="/notifications">Notifications</Link>

      </div>
    </nav>
  );
}
