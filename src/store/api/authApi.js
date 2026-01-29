// src/store/api/authApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl:
      process.env.REACT_APP_API_URL && process.env.REACT_APP_API_URL.length > 0
        ? process.env.REACT_APP_API_URL
        : "http://localhost:5000/api", // backend base URL (fallback)
  }),
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),
    }),
  }),
});

export const { useLoginMutation } = authApi;
