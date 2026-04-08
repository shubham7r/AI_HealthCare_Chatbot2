import React from "react";
import NavLinks from "./NavLinks";
import UserMenu from "./UserMenu";

const Navbar = () => {
  return (
    <>
      <style>{`
        .navbar-root {
          position: sticky;
          top: 0;
          z-index: 999;
          width: 100%;
          background: rgba(5, 10, 24, 0.92);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(99, 130, 220, 0.14);
          box-shadow: 0 4px 32px rgba(0, 0, 0, 0.4);
        }

        /* Top accent line */
        .navbar-root::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, #4f72f0, #a78bfa, #f472b6, #4f72f0);
          background-size: 200% 100%;
          animation: navbarShimmer 4s linear infinite;
        }
        @keyframes navbarShimmer {
          0%   { background-position: 0%   0%; }
          100% { background-position: 200% 0%; }
        }

        .navbar-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 32px;
          height: 68px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        /* NavLinks fills the middle */
        .navbar-links-wrap {
          display: flex;
          align-items: center;
          flex: 1;
          min-width: 0;
        }

        /* UserMenu pinned right */
        .navbar-user-wrap {
          display: flex;
          align-items: center;
          flex-shrink: 0;
        }

        @media (max-width: 880px) {
          .navbar-inner { padding: 0 16px; }
        }
      `}</style>

      <nav className="navbar-root">
        <div className="navbar-inner">
          <div className="navbar-links-wrap">
            <NavLinks />
          </div>
          <div className="navbar-user-wrap">
            <UserMenu />
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
