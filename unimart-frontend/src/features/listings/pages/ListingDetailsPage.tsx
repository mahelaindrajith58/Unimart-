import { Box, Container, Typography, Button, Divider, Breadcrumbs, Link } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { mockListings } from '../mockData';

export default function ListingDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const listing = mockListings.find((l) => l.id === id) || {
    id: id || '0',
    title: `Gear Model ${id}X`,
    imageUrl: `https://picsum.photos/seed/${id}/800/800`,
    price: 299.00
  };

  return (
    <Box className="min-h-screen pt-12 pb-24">
      <Container maxWidth="lg">
        {/* Navigation / Breadcrumbs */}
        <Box className="mb-8">
          <Button 
            startIcon={<ArrowBackIcon />} 
            onClick={() => navigate(-1)}
            sx={{ color: 'var(--color-unimart-muted)', mb: 3 }}
          >
            Back to Listings
          </Button>
          
          <Breadcrumbs aria-label="breadcrumb" sx={{ color: 'var(--color-unimart-muted)' }}>
            <Link underline="hover" color="inherit" onClick={() => navigate('/')} sx={{ cursor: 'pointer' }}>
              Home
            </Link>
            <Typography color="text.primary">{listing.title}</Typography>
          </Breadcrumbs>
        </Box>

        {/* Product Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Left: Product Image */}
          <div className="card-glow-wrapper rounded-2xl p-[2px]">
            <Box className="w-full aspect-square bg-[#141B2D] rounded-2xl flex items-center justify-center relative overflow-hidden z-10">
              <img src={listing.imageUrl} alt={listing.title} className="w-full h-full object-cover" />
            </Box>
          </div>

          {/* Right: Product Details */}
          <Box className="flex flex-col">
            <Typography variant="overline" sx={{ color: 'var(--color-unimart-secondary)', fontWeight: 700, letterSpacing: 2 }}>
              IN STOCK
            </Typography>
            
            <Typography variant="h2" className="mt-2 mb-4 text-white">
              {listing.title}
            </Typography>
            
            <Typography sx={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '2.5rem', color: 'var(--color-unimart-primary)', mb: 4 }}>
              Rs. {listing.price.toFixed(2)}
            </Typography>
            
            <Typography variant="body1" color="text.secondary" className="mb-6 leading-relaxed">
              Equip yourself with the ultimate {id}X series hardware. Designed for maximum efficiency and styled for the future. This item features hyper-responsive feedback, ergonomic stability, and a core output that surpasses industry standards.
            </Typography>
            
            <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: 4 }} />
            
            {/* Specs List */}
            <Box className="mb-8 flex flex-col gap-3">
              <div className="flex justify-between">
                <Typography color="text.secondary">Condition</Typography>
                <Typography className="text-white font-medium">Brand New</Typography>
              </div>
              <div className="flex justify-between">
                <Typography color="text.secondary">Shipping</Typography>
                <Typography className="text-white font-medium">Next-day Delivery</Typography>
              </div>
              <div className="flex justify-between">
                <Typography color="text.secondary">Warranty</Typography>
                <Typography className="text-white font-medium">2 Years Extended</Typography>
              </div>
            </Box>
            
            {/* Actions */}
            <Box className="flex gap-4 mt-auto">
              <Button 
                variant="contained" 
                color="primary" 
                size="large"
                startIcon={<ShoppingCartIcon />}
                fullWidth
                sx={{ py: 1.5, fontSize: '1.1rem' }}
              >
                Add to Cart
              </Button>
            </Box>
            
          </Box>
        </div>
      </Container>
    </Box>
  );
}
