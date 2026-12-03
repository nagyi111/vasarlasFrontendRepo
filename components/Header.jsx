import { NavLink } from 'react-router'
import { useCart } from '../src/CartContext'

export const Header = () => {

    const { cartCount } = useCart()

    return (
        <nav className="navbar bg-base-100 shadow-sm px-4 max-w-6xl mx-auto">
            <div className="navbar-start">
                <NavLink to="/" className="btn btn-ghost text-xl font-bold">
                    WebShop
                </NavLink>
            </div>

            <div className="navbar-center">
                <ul className="menu menu-horizontal px-1">
                    <li>
                        <NavLink to="/" end>Kezdőlap</NavLink>
                    </li>
                    <li>
                        <NavLink to="/products">Termékek</NavLink>
                    </li>
                </ul>
            </div>
            <div className="navbar-end">
                <NavLink
                    to="/cart"
                    className={`btn btn-ghost btn-circle ${cartCount === 0 ? "btn-disabled" : ""}`}
                    aria-label="Kosár"
                    onClick={(e) => {
                        if (cartCount === 0) {
                            e.preventDefault()
                        }
                    }}>
                    <div className="indicator">
                        {cartCount > 0 && (
                            <span className="indicator-item badge badge-primary">
                                {cartCount}
                            </span>
                        )}

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-6 h-6"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round">

                            <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 3h14" />
                            <circle cx="8" cy="20" r="1" />
                            <circle cx="18" cy="20" r="1" />
                        </svg>
                    </div>
                </NavLink>
            </div>

        </nav>
    )
}