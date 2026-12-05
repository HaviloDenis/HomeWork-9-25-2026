import { Link } from "react-router";
import { RegisterForm } from "../../features/auth/ui/RegisterForm";

export function RegisterPage() {
    return (
        <section className="auth-page">
            <RegisterForm />
            <p>
                <Link to="/login">Already have an account? Login</Link>
            </p>
        </section>
    );
}
