import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { CommentsResponse, Post, PostsResponse } from '../types/post'

interface PostsArgs {
  q?: string
  tag?: string
  limit: number
  skip: number
}

interface AddPostArgs {
  title: string
  body: string
  tags: string[]
  userId?: number
}

interface AddPostResponse {
  id: number
  title: string
  body: string
  userId: number
  tags: string[]
  reactions?: {
    likes: number
    dislikes: number
  }
  views?: number
}

export const postsApi = createApi({
  reducerPath: 'postsApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com' }),
  endpoints: (builder) => ({
    getPosts: builder.query<PostsResponse, PostsArgs>({
      query: ({ q, tag, limit, skip }) => {
        const params = new URLSearchParams({
          limit: String(limit),
          skip: String(skip),
        })
        const query = q?.trim()
        if (query) {
          params.set('q', query)
          return `/posts/search?${params}`
        }
        if (tag) {
          return `/posts/tag/${encodeURIComponent(tag)}?${params}`
        }
        return `/posts?${params}`
      },
    }),
    getPost: builder.query<Post, string | number>({
      query: (id) => `/posts/${id}`,
    }),
    getPostComments: builder.query<CommentsResponse, string>({
      query: (id) => `/posts/${id}/comments`,
    }),
    getTags: builder.query<string[], void>({
      query: () => '/posts/tag-list',
    }),
    addPost: builder.mutation<AddPostResponse, AddPostArgs>({
      query: (body) => ({
        url: '/posts/add',
        method: 'POST',
        body,
      }),
    }),
  }),
})

export const {
  useGetPostsQuery,
  useGetPostQuery,
  useGetPostCommentsQuery,
  useGetTagsQuery,
  useAddPostMutation,
} = postsApi
