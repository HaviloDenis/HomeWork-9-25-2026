import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Post } from "../types/post";

type RegisterRequest = {
    email: string;
    password: string;
};

type RegisterResponse = {
    id: number;
    email: string;
};

type LoginRequest = {
    email: string;
    password: string;
};

type LoginResponse = {
    user: {
        id: number;
        email: string;
    };
};

type MeResponse = {
    id: number;
    email: string;
};

export const baseApi = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:8000",
        credentials: "include"
    }),
    tagTypes: ["User"],
    endpoints: (builder) => ({
        getPosts: builder.query<Post[], void>({
            query: () => "/posts"
        }),
        getMe: builder.query<MeResponse, void>({
            query: () => "/auth/me",
            providesTags: ["User"]
        }),
        register: builder.mutation<RegisterResponse, RegisterRequest>({
            query: (data) => ({
                url: "/auth/register",
                method: "POST",
                body: data
            }),
            invalidatesTags: ["User"]
        }),
        login: builder.mutation<LoginResponse, LoginRequest>({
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

export const {
    useGetPostsQuery,
    useGetMeQuery,
    useRegisterMutation,
    useLoginMutation,
    useLogoutMutation
} = baseApi;
