import { useForm } from 'react-hook-form';
import { useLoginMutation } from '../api/authApi';

type LoginValues = {
    email: string;
    password: string;
};

export function LoginForm() {
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors }
    } = useForm<LoginValues>({
        mode: 'onChange',
        defaultValues: {
            email: "",
            password: ""
        }
    });

    const [loginUser] = useLoginMutation();

    async function onSubmit(data: LoginValues) {
        try {
            await loginUser(data).unwrap();
        } catch (err: any) {
            if (err?.status === 401) {
                setError("root", { message: "Invalid email or password" });
            } else if (err?.status === "FETCH_ERROR") {
                setError("root", { message: "Network error. Please try again later" });
            } else {
                setError("root", { message: "Server error. Please try again later" });
            }
        }
    }

    return (
        <form noValidate className="auth-form" onSubmit={handleSubmit(onSubmit)}>
            <h2>Login</h2>
            <input
                type="email"
                placeholder="email"
                {...register("email", {
                    required: "Email is required",
                    maxLength: {
                        value: 254,
                        message: "Email is too long"
                    },
                    pattern: {
                        value: /^\S+@\S+\.\S+$/,
                        message: "Invalid email"
                    }
                })}
            />
            {errors.email && (
                <span className="form-error">{errors.email.message}</span>
            )}

            <input
                type="password"
                placeholder="password"
                {...register("password", {
                    required: "Password is required"
                })}
            />
            {errors.password && (
                <span className="form-error">{errors.password.message}</span>
            )}

            {errors.root && (
                <span className="form-error form-error-root">{errors.root.message}</span>
            )}

            <button type="submit">Submit</button>
        </form>
    );
}
