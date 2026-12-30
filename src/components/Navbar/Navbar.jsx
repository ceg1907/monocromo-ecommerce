import { Link, NavLink, useLocation } from 'react-router-dom';
import {
    HiOutlineBars2,
    HiOutlineChevronDown,
    HiOutlineXMark,
} from 'react-icons/hi2';
import './Navbar.css';
import CartWidget from '../../features/cart/components/CartWidget/CartWidget';
import UserMenu from '../../features/auth/components/UserMenu/UserMenu';
import { useState } from 'react';
import { categorias } from '../../data/categorias';

function Navbar() {
    const [menuAbierto, setMenuAbierto] = useState(false);
    const [categoriasAbiertas, setCategoriasAbiertas] = useState(false);
    const { pathname } = useLocation();
    const enCategoria = pathname.startsWith('/category');

    const cerrarTodo = () => {
        setMenuAbierto(false);
        setCategoriasAbiertas(false);
    };
    return (
        <header className='box-header'>
            <button
                type='button'
                className='navbar-toggle'
                aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
                aria-expanded={menuAbierto}
                aria-controls='navbar-menu'
                onClick={() => setMenuAbierto(!menuAbierto)}>
                {menuAbierto ? <HiOutlineXMark /> : <HiOutlineBars2 />}
            </button>
            <Link to='/' className='logo-header'>
                monocromo<span>®</span>
            </Link>
            <nav
                id='navbar-menu'
                className={`navbar-menu ${menuAbierto ? 'abierto' : ''}`}>
                <ul>
                    <li>
                        <NavLink
                            to='/coleccion'
                            className='indice-header'
                            onClick={cerrarTodo}>
                            Productos
                        </NavLink>
                    </li>
                    <li
                        className={`navbar-categorias ${categoriasAbiertas ? 'abierto' : ''}`}
                        onMouseLeave={() => {
                            if (
                                window.matchMedia('(min-width: 961px)').matches
                            ) {
                                setCategoriasAbiertas(false);
                            }
                        }}>
                        <button
                            type='button'
                            className={`indice-header navbar-categorias-boton ${enCategoria ? 'active' : ''}`}
                            aria-expanded={categoriasAbiertas}
                            aria-controls='navbar-submenu'
                            onClick={() =>
                                setCategoriasAbiertas(!categoriasAbiertas)
                            }>
                            Categorías
                            <HiOutlineChevronDown
                                strokeWidth={2}
                                aria-hidden='true'
                            />
                        </button>
                        <ul id='navbar-submenu' className='navbar-submenu'>
                            {categorias.map((categoria) => (
                                <li key={categoria}>
                                    <NavLink
                                        to={`/category/${categoria}`}
                                        className='navbar-submenu-link'
                                        onClick={cerrarTodo}>
                                        {categoria}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </li>
                    <li>
                        <NavLink
                            to='/looks'
                            className='indice-header'
                            onClick={cerrarTodo}>
                            Looks
                        </NavLink>
                    </li>
                </ul>
            </nav>
            <div className='navbar-acciones'>
                <UserMenu />
                <CartWidget />
            </div>
        </header>
    );
}

export default Navbar;
