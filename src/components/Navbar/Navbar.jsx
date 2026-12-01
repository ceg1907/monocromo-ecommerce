import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';
import CartWidget from '../CartWidget/CartWidget';

const categorias = [
    'abrigos',
    'tejidos',
    'camisas',
    'pantalones',
    'accesorios',
];

function Navbar() {
    return (
        <header className='box-header'>
            <Link to='/' className='logo-header'>
                monocromo<span>®</span>
            </Link>
            <nav>
                <ul>
                    {categorias.map((categoria) => (
                        <li key={categoria}>
                            <NavLink
                                to={`/category/${categoria}`}
                                className='indice-header'>
                                {categoria}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
            <CartWidget />
        </header>
    );
}

export default Navbar;
