import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="bg-blue-600 text-white px-6 py-3 shadow-lg flex justify-between items-center">
      <h1 className="text-xl font-bold cursor-pointer">
        CityPulse 🚀
      </h1>

      <div className="flex gap-6 items-center text-sm font-medium">
        <Link to="/dashboard" className="hover:text-gray-200">
          Dashboard
        </Link>

        <Link to="/create" className="hover:text-gray-200">
          Report Issue
        </Link>

        <Link to="/map">Map</Link>


        <button
          onClick={logout}
          className="bg-white text-blue-600 px-3 py-1 rounded-lg hover:bg-gray-200"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
