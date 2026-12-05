import { baseApi } from "../../../shared/api/baseApi";
import type { Post } from "../model/types";

const postApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getPosts: builder.query<Post[], void>({
            query: () => "/posts"
        }),
        getPostById: builder.query<Post, number>({
            query: (id) => `/posts/${id}`
        })
    })
});

export const { useGetPostsQuery, useGetPostByIdQuery } = postApi;
