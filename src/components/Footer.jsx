
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Brand */}
          <div>
            <Link
              to="/"
              className="text-2xl font-bold text-white"
            >
              Edu<span className="text-blue-400">Share</span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-slate-400">
              Your notes, your semester, your success.
              Find and access academic resources in one place.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="transition hover:text-blue-400">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/login" className="transition hover:text-blue-400">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="transition hover:text-blue-400">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Student Resources */}
          <div>
            <h3 className="mb-4 font-semibold text-white">
              Student Resources
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/student/dashboard"
                  className="transition hover:text-blue-400"
                >
                  Student Dashboard
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="transition hover:text-blue-400"
                >
                  Study Notes
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="mb-4 font-semibold text-white">
              About EduShare
            </h3>

            <p className="text-sm leading-7 text-slate-400">
              A learning platform designed to help students
              organize their study resources and prepare better.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 border-t border-slate-700 pt-6 text-center text-sm text-slate-400">
          <p>
            © {new Date().getFullYear()} EduShare. All rights reserved.
          </p>
          <p className="mt-2">
            Built to make learning simpler.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
