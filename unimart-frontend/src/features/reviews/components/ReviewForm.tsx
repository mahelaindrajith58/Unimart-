import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Box, Button, TextField, Typography, CircularProgress, Rating } from '@mui/material';
import type { ReviewCreateRequest } from '../reviewsApi';

const reviewSchema = z.object({
  rating: z.number().min(1, 'Rating must be at least 1').max(5, 'Rating cannot exceed 5'),
  comment: z.string().max(1000, 'Comment cannot exceed 1000 characters').optional(),
});

type ReviewFormData = z.infer<typeof reviewSchema>;

interface ReviewFormProps {
  orderId: number;
  onSubmit: (data: ReviewCreateRequest) => void;
  isLoading?: boolean;
}

export function ReviewForm({ orderId, onSubmit, isLoading }: ReviewFormProps) {
  const { control, handleSubmit, formState: { errors } } = useForm<ReviewFormData>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      rating: 5,
      comment: '',
    }
  });

  const submitHandler = (data: ReviewFormData) => {
    onSubmit({ orderId, ...data });
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="space-y-4 bg-white dark:bg-[#141B2D] p-6 rounded-xl shadow">
      <Typography variant="h6" className="text-gray-900 dark:text-white">Leave a Review</Typography>
      
      <Box>
        <Typography component="legend" className="text-gray-900 dark:text-white">Rating</Typography>
        <Controller
          name="rating"
          control={control}
          render={({ field }) => (
            <Rating
              {...field}
              onChange={(_, value) => field.onChange(value || 1)}
            />
          )}
        />
        {errors.rating && <Typography color="error" variant="caption">{errors.rating.message}</Typography>}
      </Box>
      
      <Controller
        name="comment"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Comment (Optional)"
            multiline
            rows={3}
            fullWidth
            error={!!errors.comment}
            helperText={errors.comment?.message}
          />
        )}
      />
      
      <Button 
        type="submit" 
        variant="contained" 
        disabled={isLoading}
        fullWidth
      >
        {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Submit Review'}
      </Button>
    </form>
  );
}
