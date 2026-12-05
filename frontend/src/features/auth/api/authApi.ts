import type { User } from "../../../entities/user/model/types";
import { baseApi } from "../../../shared/api/baseApi";

type AuthRequest = {
    email: string;
    password: string;
};

type LoginResponse = {
    user: User;
};

const authApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        register: builder.mutation<User, AuthRequest>({
            query: (data) => ({
                url: "/auth/register",
                method: "POST",
                body: data
            }),
            invalidatesTags: ["User"]
        }),
        login: builder.mutation<LoginResponse, AuthRequest>({
            query: (data) => ({
                url: "/auth/login",
                method: "POST",
                body: data
            }),
            invalidatesTags: ["User"]
        }),
        logout: builder.mutation<void, void>({
            query: () => ({
                url: "/auth/logout",
                method: "POST"
            }),
            invalidatesTags: ["User"]
        })
    })
});

export const { useRegisterMutation, useLoginMutation, useLogoutMutation } = authApi;
