import { useParams, useNavigate } from 'react-router-dom';
import { Container, Typography, Box } from '@mui/material';
import { ListingForm } from '../components/ListingForm';
import { useGetListingQuery, useCreateListingMutation, useUpdateListingMutation } from '../listingsApi';
import type { ListingRequest } from '../listingsApi';

export default function ListingFormPage() {
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const { data: listing, isLoading: isFetching } = useGetListingQuery(Number(id), { skip: !isEdit });
  const [createListing, { isLoading: isCreating }] = useCreateListingMutation();
  const [updateListing, { isLoading: isUpdating }] = useUpdateListingMutation();

  const handleSubmit = async (data: ListingRequest) => {
    try {
      if (isEdit && id) {
        await updateListing({ id: Number(id), body: data }).unwrap();
        navigate(`/listings/${id}`);
      } else {
        const res = await createListing(data).unwrap();
        navigate(`/listings/${res.id}`);
      }
    } catch (err) {
      console.error('Failed to save listing', err);
    }
  };

  if (isEdit && isFetching) {
    return <Box className="p-8 text-center">Loading...</Box>;
  }

  return (
    <Container maxWidth="md" className="py-12">
      <Typography variant="h4" className="mb-8 text-center text-gray-900 dark:text-white">
        {isEdit ? 'Edit Listing' : 'Create New Listing'}
      </Typography>
      <ListingForm 
        initialValues={listing} 
        onSubmit={handleSubmit} 
        isLoading={isCreating || isUpdating} 
      />
    </Container>
  );
}
