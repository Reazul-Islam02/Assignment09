import { useState, useEffect } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { auth } from "../Firebase.config";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { toast } from "react-toastify";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!auth) {
      // If Firebase wasn't initialized, assume signed out
      setUser(null);
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    if (!auth) {
      toast.error("Logout failed: auth not initialized");
      return;
    }
    try {
      await signOut(auth);
      toast.success("Logged out successfully!");
      navigate("/");
    } catch (err) {
      console.error("Logout error:", err);
      toast.error("Logout failed");
    }
  };

  return (
    <div className="navbar bg-primary text-white">
      <div className="container max[1444px] navbar-start">
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </label>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 text-neutral">
            <li><NavLink to="/" className={({ isActive }) => isActive ? "text-primary font-bold" : ""}>Home</NavLink></li>
            {user && (
              <>
                <li><NavLink to="/profile" className={({ isActive }) => isActive ? "text-primary from-neutral-950" : ""}>My Profile</NavLink></li>
                <li><NavLink to="/wishlist" className={({ isActive }) => isActive ? "text-primary font-bold" : ""}>Wishlist</NavLink></li>
                <li><NavLink to="/community" className={({ isActive }) => isActive ? "text-primary font-bold" : ""}>Community</NavLink></li>
              </>
            )}
          </ul>
        </div>
        <Link to="/" className="text-2xl font-bold">
         <div className="ml-10"> ToyTopia</div>
          {/* <span className="text-xs align-top ml-1">🧸</span> */}
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li><NavLink to="/" className={({ isActive }) => isActive ? "text-secondary font-bold" : ""}>Home</NavLink></li>
          {user && (
            <>
              <li><NavLink to="/profile" className={({ isActive }) => isActive ? "text-secondary font-bold" : ""}>My Profile</NavLink></li>
              <li><NavLink to="/wishlist" className={({ isActive }) => isActive ? "text-secondary font-bold" : ""}>Wishlist</NavLink></li>
              <li><NavLink to="/community" className={({ isActive }) => isActive ? "text-secondary font-bold" : ""}>Community</NavLink></li>
            </>
          )}
        </ul>
      </div>
      <div className="navbar-end ">
        {loading ? (
          <span className="loading loading-spinner"></span>
        ) : user ? (
          <div className="dropdown dropdown-end mr-10 ">
            <label tabIndex={0} className="btn btn-ghost btn-circle avatar bg-white">
              <div className="w-10 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2 bg-white">
                <img 
                  src={user.photoURL || `https://api.dicebear.com/7.x/initials/svg?seed=${user.displayName}`} 
                  alt="User" 
                  className="w-full h-full object-cover"
                />
              </div>
            </label>
            <ul tabIndex={0} className=" bg-white dropdown-content z-[1] menu menu-sm p-2 shadow bg-base-100 rounded-box w-52 text-neutral">
              <li className="menu-title px-4 py-2 ">
                <span className="font-bold">{user.displayName}</span>
                <span className="text-xs opacity-60">{user.email}</span>
              </li>
              <div className="divider my-0 "></div>
              <li>
                <NavLink to="/profile" className="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 bg-white">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  My Profile
                </NavLink>
              </li>
              <li>
                <NavLink to="/wishlist" className="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 bg-white">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                  </svg>
                  Wishlist
                </NavLink>
              </li>
              <li>
                <NavLink to="/community" className="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 bg-white">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                  </svg>
                  Community Corner
                </NavLink>
              </li>
              <div className="divider my-0"></div>
              <li>
                <button onClick={handleLogout} className="flex items-center gap-2 text-error">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 bg-white">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
                  </svg>
                  Logout
                </button>
              </li>
            </ul>
          </div>
        ) : (
          <Link to="/login" className="btn btn-secondary">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
            </svg>
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;