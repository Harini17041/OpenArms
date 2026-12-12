import { Link } from "react-router-dom";
import "../style/navbar.css"

function Navbar() {
    return (
        <nav className='nav'>
            <Link to="/" className='nav-link'>Home</Link>
            <Link to="/explore" className='nav-link'>Explore</Link>
            <Link to="/find-support" className='nav-link'>Find Support</Link>
            <Link to="/about" className='nav-link'>About</Link>
        </nav>
    ) 
}     

export default Navbar;