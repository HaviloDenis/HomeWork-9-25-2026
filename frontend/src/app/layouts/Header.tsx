import { Link } from "react-router";

export function Header() {
    return (
        <header className="header">
            <Link to="/posts">Posts</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/profile">Profile</Link>
        </header>
    );
}
