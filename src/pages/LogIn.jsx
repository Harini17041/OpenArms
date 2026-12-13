
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../services/auth";
import "../style/auth.css";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleLogin(e) {
        e.preventDefault();
        setError("");

        if (!email.trim() || !password) {
            setError("Please enter your email and password.");
            return;
        }

        try {
            setLoading(true);

            await login(email.trim(), password);

            navigate("/account");

        } catch (err) {
            setError(err.message || "Unable to log in.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="authPage">
            <section className="authContainer">

                <h1 className="authLogo">OpenArms</h1>

                <h2>Welcome back</h2>

                <p className="authSubtitle">
                    Log in to access your OpenArms account.
                </p>

                <form onSubmit={handleLogin} className="authForm">

                    <label>Email address</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {error && (
                        <p className="authError">{error}</p>
                    )}

                    <button
                        type="submit"
                        className="authButton"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Log In"}
                    </button>

                </form>

                <p className="authRedirect">
                    Don't have an account?{" "}
                    <Link to="/signup">Sign up</Link>
                </p>

            </section>
        </main>
    );
}

export default Login;
