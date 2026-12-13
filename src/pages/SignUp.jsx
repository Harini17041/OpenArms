
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signup } from "../services/auth";
import "../style/auth.css";

function Signup() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSignup(e) {
        e.preventDefault();
        setError("");

        if (!username.trim() || !email.trim() || !password) {
            setError("Please fill in all fields.");
            return;
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            setLoading(true);

            const data = await signup(
                username.trim(),
                email.trim(),
                password
            );

            if (data.session) {
                navigate("/account");
            } else {
                setError(
                    "Account created! Please check your email to confirm your account before logging in."
                );
            }

        } catch (err) {
            setError(err.message || "Unable to create account.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="authPage">
            <section className="authContainer">

                <h1 className="authLogo">OpenArms</h1>

                <h2>Create an account</h2>
                <p className="authSubtitle">
                    Join OpenArms and discover resources that can help.
                </p>

                <form onSubmit={handleSignup} className="authForm">

                    <label>Username</label>
                    <input
                        type="text"
                        placeholder="Choose a username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />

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
                        placeholder="Create a password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <label>Confirm password</label>
                    <input
                        type="password"
                        placeholder="Confirm your password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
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
                        {loading ? "Creating account..." : "Sign Up"}
                    </button>

                </form>

                <p className="authRedirect">
                    Already have an account?{" "}
                    <Link to="/login">Log in</Link>
                </p>

            </section>
        </main>
    );
}

export default Signup;
