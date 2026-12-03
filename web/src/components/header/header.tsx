import '../logo/logo'
import Logo from '../logo/logo';
import './header.css'

function Header() {
    return (
    <header className='header'>
        <a href='/' className='header-home-link'>
            <Logo />
        </a>
    </header>       
    );
}

export default Header;