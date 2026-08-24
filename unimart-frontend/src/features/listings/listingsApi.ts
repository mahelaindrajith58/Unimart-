import { baseApi } from '../../services/baseApi';

export interface ListingRequest {
  title: string;
  description: string;
  price: number;
  categoryId: number;
}

export type ListingStatus = 'AVAILABLE' | 'RESERVED' | 'SOLD' | 'ARCHIVED';

export interface ListingResponse {
  id: number;
  sellerId: number;
  sellerName: string;
  categoryId: number;
  categoryName: string;
  title: string;
  description: string;
  price: number;
  status: ListingStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

export interface GetListingsArgs {
  q?: string;
  categoryId?: number;
  status?: ListingStatus;
  page?: number;
  size?: number;
}

export const listingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getListings: builder.query<Page<ListingResponse>, GetListingsArgs | void>({
      query: (args) => {
        const params = new URLSearchParams();
        if (args) {
          if (args.q) params.append('q', args.q);
          if (args.categoryId !== undefined) params.append('categoryId', args.categoryId.toString());
          if (args.status) params.append('status', args.status);
          if (args.page !== undefined) params.append('page', args.page.toString());
          if (args.size !== undefined) params.append('size', args.size.toString());
        }
        return {
          url: '/listings',
          params,
        };
      },
      providesTags: (result) =>
        result
          ? [
              ...result.content.map(({ id }) => ({ type: 'Listing' as const, id })),
              { type: 'Listing', id: 'LIST' },
            ]
          : [{ type: 'Listing', id: 'LIST' }],
    }),
    getListing: builder.query<ListingResponse, number>({
      query: (id) => `/listings/${id}`,
      providesTags: (result, error, id) => [{ type: 'Listing', id }],
    }),
    createListing: builder.mutation<ListingResponse, ListingRequest>({
      query: (body) => ({
        url: '/listings',
        method: 'POST',
        body,
      }),
      invalidatesTags: [{ type: 'Listing', id: 'LIST' }],
    }),
    updateListing: builder.mutation<ListingResponse, { id: number; body: ListingRequest }>({
      query: ({ id, body }) => ({
        url: `/listings/${id}`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Listing', id },
        { type: 'Listing', id: 'LIST' },
      ],
    }),
    archiveListing: builder.mutation<void, number>({
      query: (id) => ({
        url: `/listings/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'Listing', id },
        { type: 'Listing', id: 'LIST' },
      ],
    }),
  }),
});

export const {
  useGetListingsQuery,
  useGetListingQuery,
  useCreateListingMutation,
  useUpdateListingMutation,
  useArchiveListingMutation,
} = listingsApi;
