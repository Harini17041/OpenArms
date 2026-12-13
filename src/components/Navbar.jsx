import { Link } from "react-router-dom";
import { supabase } from "../services/supabase";
import { useEffect, useState } from "react";
import "../style/navbar.css"

function Navbar() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function getSession() {
            const { data } = await supabase.auth.getSession();
            setUser(data.session?.user ?? null);
            setLoading(false);
        }

        getSession();

        const { data: { subscription } } =
            supabase.auth.onAuthStateChange((_event, session) => {
                setUser(session?.user ?? null);
                setLoading(false);
            });

        return () => subscription.unsubscribe();
    }, []);

    return (
        <nav className='nav'>
            <Link to="/" className='nav-link'>Home</Link>
            <Link to="/explore" className='nav-link'>Explore</Link>
            <Link to="/find-support" className='nav-link'>Find Support</Link>
            <Link to="/about" className='nav-link'>About</Link>

            {!loading && (
                user ? (
                    <>
                        <Link to="/saved-resources" className="nav-link">Saved</Link>
                        <Link to="/account" className="nav-link">Account</Link>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="nav-link">Log In</Link>
                        <Link to="/signup" className="nav-link">Sign Up</Link>
                    </>
                )
            )}
        </nav>
    )
}

export default Navbar;