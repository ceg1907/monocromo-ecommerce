import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';
import CartWidget from '../CartWidget/CartWidget';
import UserMenu from '../UserMenu/UserMenu';
import { useState } from 'react';
import { HiOutlineBars2, HiOutlineXMark } from 'react-icons/hi2';

const categorias = [
    'abrigos',
    'tejidos',
    'camisas',
    'pantalones',
    'accesorios',
];

function Navbar() {
    const [menuAbierto, setMenuAbierto] = useState(false);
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
                    {categorias.map((categoria) => (
                        <li key={categoria}>
                            <NavLink
                                to={`/category/${categoria}`}
                                className='indice-header'
                                onClick={() => setMenuAbierto(false)}>
                                {categoria}
                            </NavLink>
                        </li>
                    ))}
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
