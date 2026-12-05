import { baseApi } from "../../../shared/api/baseApi";
import type { User } from "../model/types";

const userApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getMe: builder.query<User, void>({
            query: () => "/auth/me",
            providesTags: ["User"]
        })
    })
});

export const { useGetMeQuery } = userApi;
