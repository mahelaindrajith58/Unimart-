import { useParams, useNavigate } from 'react-router-dom';
import { Container, Typography, Alert } from '@mui/material';
import { ReviewForm } from '../components/ReviewForm';
import { useCreateReviewMutation } from '../reviewsApi';

export default function OrderReviewPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const [createReview, { isLoading, error }] = useCreateReviewMutation();

  const handleSubmit = async (data: any) => {
    try {
      await createReview(data).unwrap();
      navigate('/'); // Go back to listings or orders
    } catch (err) {
      console.error('Failed to create review', err);
    }
  };

  // Extract custom error messages to handle 409/403 properly
  let errorMessage = null;
  if (error && 'status' in error) {
    if (error.status === 409) {
      errorMessage = 'This order has already been reviewed, or is not yet completed.';
    } else if (error.status === 403) {
      errorMessage = 'You are not authorized to review this order.';
    } else {
      errorMessage = 'An error occurred while submitting your review.';
    }
  }

  return (
    <Container maxWidth="sm" className="py-12">
      <Typography variant="h4" className="mb-6 text-center text-gray-900 dark:text-white">
        Review Your Order
      </Typography>
      
      {errorMessage && (
        <Alert severity="error" className="mb-6">
          {errorMessage}
        </Alert>
      )}

      <ReviewForm 
        orderId={Number(orderId)} 
        onSubmit={handleSubmit} 
        isLoading={isLoading} 
      />
    </Container>
  );
}
