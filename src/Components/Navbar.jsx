import { Link } from "react-router";

export default function Navbar({ totalCount }) {
  return (
    <div className="navbar bg-base-100 mb-8 px-12 border-b">
      <div className="flex-1">

        <Link to="/" className="text-xl font-bold text-primary px-4 py-2 block">
          Darsh Shop
        </Link>
      </div>

      <div className="flex-none">
        <ul className="menu menu-horizontal px-1 gap-2">

          <li><Link to="/admin">Admin</Link></li>
          <li>
            <Link to="/cart" className="btn btn-circle">
              <div className="indicator">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span className="badge badge-sm badge-primary indicator-item">{totalCount}</span>
              </div>
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}


