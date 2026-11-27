import { useForm } from 'react-hook-form';
import { useRegisterMutation } from '../api/baseApi';

type RegisterValues = {
    email: string;
    password: string;
};

export function RegisterForm() {
    const {
        register,
        handleSubmit,
        reset,
        setError,
        formState: { errors }
    } = useForm<RegisterValues>({
        mode: 'onChange',
        defaultValues: {
            email: "",
            password: ""
        }
    });

    const [registerUser] = useRegisterMutation();

    async function onSubmit(data: RegisterValues) {
        try {
            await registerUser(data).unwrap();
            reset();
            alert("User created successfully");
        } catch (err: any) {
            if (err?.status === 409) {
                setError("root", { message: "This email is already taken" });
            } else if (err?.status === "FETCH_ERROR") {
                setError("root", { message: "Network error. Please try again later" });
            } else {
                setError("root", { message: "Failed to register" });
            }
        }
    }

    return (
        <form noValidate className="auth-form" onSubmit={handleSubmit(onSubmit)}>
            <h2>Registration</h2>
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
