import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuPath, setMenuPath] = useState(null);
  const menuOpen = menuPath === location.pathname;
  const closeMenu = () => setMenuPath(null);
  const toggleMenu = () =>
    setMenuPath((prev) =>
      prev === location.pathname ? null : location.pathname
    );
  const token = localStorage.getItem("token");

  let role = null;
  let isApprovedFaculty = false;

  if (token) {
    try {
      const decoded = jwtDecode(token);

      // Verify token hasn't expired
      if (decoded.exp && decoded.exp * 1000 < Date.now()) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        role = null;
      } else {
        role = decoded.role;

        let status = decoded.approvalStatus;
        if (!status) {
          const stored = localStorage.getItem("user");
          if (stored) {
            try {
              status = JSON.parse(stored)?.approvalStatus;
            } catch {}
          }
        }
        isApprovedFaculty = status === "approved";
      }
    } catch {
      role = null;
    }
  }

  function handleLogout() {
    closeMenu();
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("approvalStatus");
    navigate("/login");
  }

  const linkClass = (path, activePaths = [path]) => {
    const isActive = activePaths.includes(location.pathname.toLowerCase());

    return `whitespace-nowrap rounded-xl px-4 py-2 font-medium text-sm transition ${
      isActive
        ? "bg-blue-50 text-blue-700 font-bold"
        : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
    }`;
  };

  const mobileLinkClass = (path, activePaths = [path]) => {
    const isActive = activePaths.includes(location.pathname.toLowerCase());

    return `block w-full rounded-xl px-4 py-2.5 text-sm font-medium transition ${
      isActive
        ? "bg-blue-50 text-blue-700 font-bold"
        : "text-slate-700 hover:bg-slate-50 hover:text-blue-600"
    }`;
  };

  const facultyTarget = isApprovedFaculty
    ? "/faculty/dashboard"
    : "/faculty/pending";

  return (
    <nav className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-10">
        <Link to="/" className="flex shrink-0 items-center gap-2 text-xl font-black text-slate-900 sm:text-2xl">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
            E
          </span>
          <span>
            Edu<span className="text-blue-600">Share</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-3 md:flex lg:gap-5">
          <Link to="/" className={linkClass("/")}>
            Home
          </Link>

          {/* Guest Links */}
          {!role && (
            <>
              <Link to="/login" className={linkClass("/login")}>
                Login
              </Link>

              <Link
                to="/register"
                className="whitespace-nowrap rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 active:scale-[0.98]"
              >
                Get Started
              </Link>
            </>
          )}

          {/* Student Links */}
          {role === "student" && (
            <>
              <Link
                to="/student/dashboard"
                className={linkClass("/student/dashboard")}
              >
                Student Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="cursor-pointer whitespace-nowrap rounded-xl bg-red-50 px-4 py-2 text-sm font-bold text-red-600 transition hover:bg-red-100"
              >
                Logout
              </button>
            </>
          )}

          {/* Faculty Links */}
          {role === "faculty" && (
            <>
              <Link
                to={facultyTarget}
                className={linkClass(facultyTarget, [
                  "/faculty/dashboard",
                  "/faculty/pending",
                ])}
              >
                {isApprovedFaculty ? "Faculty Dashboard" : "Approval Status"}
              </Link>

              <button
                onClick={handleLogout}
                className="cursor-pointer whitespace-nowrap rounded-xl bg-red-50 px-4 py-2 text-sm font-bold text-red-600 transition hover:bg-red-100"
              >
                Logout
              </button>
            </>
          )}

          {/* Admin Links */}
          {role === "admin" && (
            <>
              <Link
                to="/admin/dashboard"
                className={linkClass("/admin/dashboard")}
              >
                Admin Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="cursor-pointer whitespace-nowrap rounded-xl bg-red-50 px-4 py-2 text-sm font-bold text-red-600 transition hover:bg-red-100"
              >
                Logout
              </button>
            </>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={toggleMenu}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-50 md:hidden"
        >
          {menuOpen ? (
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="border-t border-slate-200/80 bg-white px-4 py-3 shadow-sm md:hidden">
          <div className="flex flex-col gap-1.5">
            <Link to="/" className={mobileLinkClass("/")}>
              Home
            </Link>

            {!role && (
              <>
                <Link to="/login" className={mobileLinkClass("/login")}>
                  Login
                </Link>

                <Link
                  to="/register"
                  className="mt-1 block w-full rounded-xl bg-blue-600 px-4 py-2.5 text-center text-sm font-bold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700"
                >
                  Get Started
                </Link>
              </>
            )}

            {role === "student" && (
              <>
                <Link
                  to="/student/dashboard"
                  className={mobileLinkClass("/student/dashboard")}
                >
                  Student Dashboard
                </Link>

                <button
                  onClick={handleLogout}
                  className="mt-1 w-full cursor-pointer rounded-xl bg-red-50 px-4 py-2.5 text-left text-sm font-bold text-red-600 transition hover:bg-red-100"
                >
                  Logout
                </button>
              </>
            )}

            {role === "faculty" && (
              <>
                <Link
                  to={facultyTarget}
                  className={mobileLinkClass(facultyTarget, [
                    "/faculty/dashboard",
                    "/faculty/pending",
                  ])}
                >
                  {isApprovedFaculty ? "Faculty Dashboard" : "Approval Status"}
                </Link>

                <button
                  onClick={handleLogout}
                  className="mt-1 w-full cursor-pointer rounded-xl bg-red-50 px-4 py-2.5 text-left text-sm font-bold text-red-600 transition hover:bg-red-100"
                >
                  Logout
                </button>
              </>
            )}

            {role === "admin" && (
              <>
                <Link
                  to="/admin/dashboard"
                  className={mobileLinkClass("/admin/dashboard")}
                >
                  Admin Dashboard
                </Link>

                <button
                  onClick={handleLogout}
                  className="mt-1 w-full cursor-pointer rounded-xl bg-red-50 px-4 py-2.5 text-left text-sm font-bold text-red-600 transition hover:bg-red-100"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
