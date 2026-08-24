import { baseApi } from '../../services/baseApi';
import type { Page } from '../listings/listingsApi';

export interface ReviewCreateRequest {
  orderId: number;
  rating: number;
  comment?: string;
}

export interface ReviewUpdateRequest {
  rating: number;
  comment?: string;
}

export interface ReviewResponse {
  id: number;
  orderId: number;
  reviewerId: number;
  reviewerName: string;
  revieweeId: number;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
}

export const reviewsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getListingReviews: builder.query<Page<ReviewResponse>, { listingId: number; page?: number; size?: number }>({
      query: ({ listingId, page = 0, size = 10 }) => 
        `/listings/${listingId}/reviews?page=${page}&size=${size}`,
      providesTags: (result, error, arg) => [{ type: 'Review', id: `LISTING_${arg.listingId}` }],
    }),
    createReview: builder.mutation<ReviewResponse, ReviewCreateRequest>({
      query: (body) => ({
        url: '/reviews',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Review'],
    }),
    updateReview: builder.mutation<ReviewResponse, { id: number; body: ReviewUpdateRequest }>({
      query: ({ id, body }) => ({
        url: `/reviews/${id}`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Review', id }, 'Review'],
    }),
    deleteReview: builder.mutation<void, number>({
      query: (id) => ({
        url: `/reviews/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Review'],
    }),
  }),
});

export const {
  useGetListingReviewsQuery,
  useCreateReviewMutation,
  useUpdateReviewMutation,
  useDeleteReviewMutation,
} = reviewsApi;
