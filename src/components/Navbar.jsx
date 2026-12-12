import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className='nav'>
            <Link to="/" className='nav-link'>Home</Link>
            <Link to="/explore" className='nav-link'>Explore</Link>
            <Link to="/find-support" className='nav-link'>Find Support</Link>
            <Link to="/results" className='nav-link'>Results</Link>
        </nav>
    ) 
}     

export default Navbar;