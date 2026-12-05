import { Link } from "react-router";
import { LoginForm } from "../../features/auth/ui/LoginForm";

export function LoginPage() {
    return (
        <section className="auth-page">
            <LoginForm />
            <p>
                <Link to="/register">Create an account</Link>
            </p>
            <p>
                <Link to="/profile">Go to profile</Link>
            </p>
        </section>
    );
}
