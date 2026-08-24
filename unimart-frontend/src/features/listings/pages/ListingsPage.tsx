import { Box, Container, Typography, CircularProgress, TextField, Button } from '@mui/material';
import { useState } from 'react';
import { HeroSection } from '../components/HeroSection';
import { ListingCard } from '../components/ListingCard';
import { useGetListingsQuery } from '../listingsApi';

export default function ListingsPage() {
  const [page, setPage] = useState(0);
  const [q, setQ] = useState('');
  const [search, setSearch] = useState('');

  const { data, isLoading, isError } = useGetListingsQuery({ page, size: 12, q: search });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(0);
    setSearch(q);
  };

  return (
    <Box className="min-h-screen pb-24">
      <HeroSection />
      
      <Container maxWidth="lg">
        <Box className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
          <Typography variant="h4" className="text-gray-900 dark:text-white">
            Listings
          </Typography>
          <form onSubmit={handleSearch} className="flex gap-2">
            <TextField 
              size="small" 
              placeholder="Search..." 
              value={q} 
              onChange={(e) => setQ(e.target.value)} 
            />
            <Button type="submit" variant="contained">Search</Button>
          </form>
        </Box>
        
        {isLoading && (
          <Box className="flex justify-center my-12">
            <CircularProgress />
          </Box>
        )}
        
        {isError && (
          <Typography color="error" className="text-center my-12">
            Failed to load listings.
          </Typography>
        )}
        
        {data?.content && data.content.length === 0 && (
          <Typography className="text-center my-12 text-gray-500">
            No listings found.
          </Typography>
        )}
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {data?.content?.map(listing => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>

        {data && data.totalPages > 1 && (
          <Box className="flex justify-center gap-4 mt-12">
            <Button disabled={page === 0} onClick={() => setPage(p => p - 1)}>Previous</Button>
            <Typography className="self-center">Page {page + 1} of {data.totalPages}</Typography>
            <Button disabled={page >= data.totalPages - 1} onClick={() => setPage(p => p + 1)}>Next</Button>
          </Box>
        )}
      </Container>
    </Box>
  );
}
