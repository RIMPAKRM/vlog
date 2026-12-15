import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { CommentsResponse, Post, PostsResponse } from '../types/post'

export const postsApi = createApi({
  reducerPath: 'postsApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com' }),
  endpoints: (builder) => ({
    getPosts: builder.query<PostsResponse, void>({
      query: () => '/posts',
    }),
    getPost: builder.query<Post, string>({
      query: (id) => `/posts/${id}`,
    }),
    getPostComments: builder.query<CommentsResponse, string>({
      query: (id) => `/posts/${id}/comments`,
    }),
  }),
})

export const {
  useGetPostsQuery,
  useGetPostQuery,
  useGetPostCommentsQuery,
} = postsApi
