import { Link, useNavigate } from "react-router";
import useAuth from "../../hooks/useAuth";

const NavBar = () => {
  const { isAuthenticated, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = () => {
    signOut();
    navigate("/");
  };

  return (
    <nav className="border-b border-[#eaeaea] bg-white py-4 px-6 flex justify-between items-center sticky top-0 z-50">
      <Link to="/" className="font-serif text-xl font-semibold tracking-tight text-[#2f3437]">
        BlogSite
      </Link>
      <div className="flex items-center gap-4">
        {!isAuthenticated ? (
          <Link to="/auth" className="btn-ghost text-xs font-medium uppercase tracking-wider py-1.5 px-3">
            Sign in
          </Link>
        ) : (
          <button
            onClick={handleSignOut}
            className="btn-ghost text-xs font-medium uppercase tracking-wider py-1.5 px-3 text-[#787774] hover:text-[#2f3437] hover:border-[#2f3437]"
          >
            Sign out
          </button>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
