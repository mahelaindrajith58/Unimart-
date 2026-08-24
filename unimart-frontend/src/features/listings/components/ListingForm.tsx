import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Box, Button, TextField, Typography, CircularProgress } from '@mui/material';
import type { ListingRequest } from '../listingsApi';

const listingSchema = z.object({
  title: z.string().min(1, 'Title is required').max(160, 'Title cannot exceed 160 characters'),
  description: z.string().min(1, 'Description is required').max(5000, 'Description cannot exceed 5000 characters'),
  price: z.number().min(0, 'Price must be greater than or equal to 0'),
  categoryId: z.number().min(1, 'Category is required'),
});

type ListingFormData = z.infer<typeof listingSchema>;

interface ListingFormProps {
  initialValues?: Partial<ListingFormData>;
  onSubmit: (data: ListingRequest) => void;
  isLoading?: boolean;
}

export function ListingForm({ initialValues, onSubmit, isLoading }: ListingFormProps) {
  const { control, handleSubmit, formState: { errors } } = useForm<ListingFormData>({
    resolver: zodResolver(listingSchema),
    defaultValues: {
      title: initialValues?.title || '',
      description: initialValues?.description || '',
      price: initialValues?.price || 0,
      categoryId: initialValues?.categoryId || 1, // Defaulting to 1 for this lab
    }
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl mx-auto p-6 bg-white dark:bg-[#141B2D] rounded-xl shadow">
      <Typography variant="h5" className="mb-4 text-gray-900 dark:text-white">Listing Details</Typography>
      
      <Controller
        name="title"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Title"
            fullWidth
            error={!!errors.title}
            helperText={errors.title?.message}
          />
        )}
      />
      
      <Controller
        name="description"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Description"
            multiline
            rows={4}
            fullWidth
            error={!!errors.description}
            helperText={errors.description?.message}
          />
        )}
      />
      
      <Box className="grid grid-cols-2 gap-4">
        <Controller
          name="price"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              type="number"
              label="Price (Rs.)"
              fullWidth
              error={!!errors.price}
              helperText={errors.price?.message}
              onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
            />
          )}
        />
        
        <Controller
          name="categoryId"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              type="number"
              label="Category ID"
              fullWidth
              error={!!errors.categoryId}
              helperText={errors.categoryId?.message}
              onChange={(e) => field.onChange(parseInt(e.target.value, 10) || 1)}
            />
          )}
        />
      </Box>
      
      <Button 
        type="submit" 
        variant="contained" 
        color="primary" 
        size="large" 
        fullWidth
        disabled={isLoading}
      >
        {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Save Listing'}
      </Button>
    </form>
  );
}
