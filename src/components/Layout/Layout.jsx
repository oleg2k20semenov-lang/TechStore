
import { NavLink, Outlet } from 'react-router-dom';

import { useCart } from '../../context/CartContext.jsx';

import styles from './Layout.module.css';

function Layout() {
    const { cartItems } = useCart();

    const cartCount = cartItems.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    return (
        <div className={styles.layout}>
            <header className={styles.header}>
                <div className={styles.headerInner}>
                    <NavLink to="/" className={styles.logo}>
                        TechStore
                    </NavLink>

                    <nav className={styles.navigation}>
                        <NavLink
                            to="/"
                            end
                            className={({ isActive }) =>
                                isActive ? styles.active : ''
                            }
                        >
                            Каталог
                        </NavLink>

                        <NavLink
                            to="/cart"
                            className={({ isActive }) =>
                                isActive ? styles.active : ''
                            }
                        >
                            Корзина ({cartCount})
                        </NavLink>
                    </nav>
                </div>
            </header>

            <main className={styles.main}>
                <Outlet />
            </main>

            <footer className={styles.footer}>
                <p>TechStore — учебный интернет-магазин.</p>
            </footer>
        </div>
    );
}

export default Layout;
