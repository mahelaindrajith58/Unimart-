import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import type { ListingResponse } from '../listingsApi';

export function ListingCard({ listing }: { listing: ListingResponse }) {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(`/listings/${listing.id}`)}
      className="card-glow-wrapper h-full flex flex-col relative overflow-hidden group cursor-pointer"
    >
      <div className="bg-[#141B2D] dark:bg-[#141B2D] bg-white absolute inset-[2px] rounded-[14px] z-0 transition-colors"></div>
      
      <Box className="relative z-10 p-5 flex flex-col h-full">
        <Typography variant="h6" className="mb-1 text-gray-900 dark:text-white line-clamp-1">
          {listing.title}
        </Typography>
        
        <Typography variant="body2" color="text.secondary" className="mb-4 line-clamp-2 flex-grow">
          {listing.description}
        </Typography>
        
        <Box className="flex justify-between items-center mt-auto">
          <Typography sx={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1.25rem', color: 'var(--color-unimart-primary)' }}>
            Rs. {listing.price.toFixed(2)}
          </Typography>
          <Button variant="contained" size="small" color="primary" onClick={(e) => { e.stopPropagation(); navigate(`/listings/${listing.id}`); }}>
            View
          </Button>
        </Box>
      </Box>
    </div>
  );
}
