import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../../store/authSlice";

function Navbar() {
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logoutUser());

    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-600">
          MultiStore
        </Link>

        {/* Navigation */}
        <div className="hidden md:flex gap-6">
          <Link to="/">Home</Link>

          <Link to="/products">Products</Link>
        </div>

        {/* Search */}
        <div className="hidden md:block">
          <input
            type="text"
            placeholder="Search Products..."
            className="border rounded-lg px-3 py-2"
          />
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <Link to="/cart">
            <FaShoppingCart size={22} />
          </Link>

          {!user && (
            <>
              <Link to="/login" className="text-blue-600">
                Login
              </Link>

              <Link
                to="/register"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg"
              >
                Register
              </Link>
            </>
          )}

          {user && (
            <div className="flex items-center gap-4">
              {/* Customer */}
              {user.role === "customer" && <Link to="/profile">Profile</Link>}

              {/* Vendor */}
              {user.role === "vendor" && (
                <>
                  <Link to="/vendor">Dashboard</Link>

                  <Link to="/vendor/store">My Store</Link>
                </>
              )}

              {/* Admin */}
              {user.role === "admin" && (
                <>
                  <Link to="/admin">Admin Panel</Link>

                  <Link to="/admin/pending-stores">Approvals</Link>
                </>
              )}

              <span className="font-medium">{user.name}</span>

              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded-lg"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
