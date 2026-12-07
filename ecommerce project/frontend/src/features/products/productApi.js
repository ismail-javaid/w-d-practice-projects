import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Express backend base URL
export const API_BASE_URL = 'http://localhost:3000';

export const productApi = createApi({
  reducerPath: 'productApi',
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
  }),
  tagTypes: ['Product'],
  endpoints: (builder) => ({
    // GET /products
    getProducts: builder.query({
      query: () => '/products',
      providesTags: ['Product'],
    }),

    // POST /products
    addProduct: builder.mutation({
      query: (newProduct) => ({
        url: '/products',
        method: 'POST',
        body: newProduct,
      }),
      invalidatesTags: ['Product'],
    }),

    // PUT /products/:id
    updateProduct: builder.mutation({
      query: ({ id, ...updatedFields }) => ({
        url: `/products/${id}`,
        method: 'PUT',
        body: updatedFields,
      }),
      invalidatesTags: ['Product'],
    }),

    // DELETE /products/:id
    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `/products/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Product'],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useAddProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productApi;
