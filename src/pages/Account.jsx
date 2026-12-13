
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../services/supabase";
import { logout, getProfile } from "../services/auth";
import "../style/account.css";
import Navbar from "../components/Navbar";

function Account() {
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        async function loadAccount() {
            try {
                const { data, error } = await supabase.auth.getUser();

                if (error || !data.user) {
                    navigate("/login");
                    return;
                }

                const currentUser = data.user;
                const currentProfile = await getProfile(currentUser.id);

                if (active) {
                    setUser(currentUser);
                    setProfile(currentProfile);
                }

            } catch (err) {
                if (active) {
                    setError(err.message);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadAccount();

        return () => {
            active = false;
        };
    }, [navigate]);

    async function handleLogout() {
        try {
            await logout();
            navigate("/");
        } catch (err) {
            setError(err.message);
        }
    }

    if (loading) {
        return <main className="accountPage">Loading account...</main>;
    }

    if (error) {
        return (
            <main className="accountPage">
                <p className="accountError">{error}</p>
            </main>
        );
    }

    if (!user || !profile) return null;

    return (
        <main className="accountPage">

            <Navbar />

            <section className="accountHeader">
                <p className="accountEyebrow">YOUR OPENARMS ACCOUNT</p>
                <h1>Welcome, {profile.username}.</h1>
                <p>Manage your account and your saved resources.</p>
            </section>

            <section className="accountContent">

                <div className="accountCard">
                    <h2>Account information</h2>

                    <div className="accountDetail">
                        <span>Username</span>
                        <p>{profile.username}</p>
                    </div>

                    <div className="accountDetail">
                        <span>Email address</span>
                        <p>{user.email}</p>
                    </div>

                    <div className="accountDetail">
                        <span>Member since</span>
                        <p>
                            {new Date(user.created_at).toLocaleDateString()}
                        </p>
                    </div>
                </div>

                <div className="accountCard">
                    <h2>Your resources</h2>

                    <p>
                        Keep track of the resources you've found useful.
                    </p>

                    <Link
                        to="/saved-resources"
                        className="accountLink"
                    >
                        View saved resources →
                    </Link>
                </div>

                <div className="accountActions">
                    <button
                        className="logoutButton"
                        onClick={handleLogout}
                    >
                        Log out
                    </button>
                </div>

            </section>

        </main>
    );
}

export default Account;
