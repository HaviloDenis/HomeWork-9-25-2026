import { Link } from "react-router";
import { useGetMeQuery } from "../../entities/user/api/userApi";
import { useLogoutMutation } from "../../features/auth/api/authApi";

export function ProfilePage() {
    const { data: user, isLoading, isError } = useGetMeQuery();
    const [logout] = useLogoutMutation();

    if (isLoading) {
        return <p>Loading profile...</p>;
    }

    return (
        <section>
            <h1>Profile</h1>
            {user && !isError ? (
                <div className="user-info">
                    <span>Logged in as: <strong>{user.email}</strong></span>
                    <button type="button" onClick={() => logout()} className="logout-btn">Logout</button>
                </div>
            ) : (
                <div className="auth-page">
                    <p>You are not logged in</p>
                    <p>
                        <Link to="/login">Login</Link>
                    </p>
                    <p>
                        <Link to="/register">Register</Link>
                    </p>
                </div>
            )}
        </section>
    );
}
