import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Chip,
  CircularProgress,
  Alert
} from '@mui/material';
import { Fastfood, LocalDining, Restaurant } from '@mui/icons-material';
import { productAPI, categoryAPI } from '../../services/api';

const Home = () => {
  const navigate = useNavigate();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [productsResponse, categoriesResponse] = await Promise.all([
        productAPI.getFeaturedProducts(),
        categoryAPI.getCategoriesWithProducts()
      ]);
      
      setFeaturedProducts(productsResponse.data.slice(0, 6)); // Show first 6 featured products
      setCategories(categoriesResponse.data);
    } catch (err) {
      setError('Failed to load data. Please try again.');
      console.error('Error loading data:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(price);
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #F1641C 0%, #FF6B35 100%)',
          color: 'white',
          py: 8,
          textAlign: 'center'
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
            Flame-Grilled Goodness
          </Typography>
          <Typography variant="h5" paragraph>
            Experience the taste of Burger King's iconic flame-grilled burgers and delicious sides
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/menu')}
            sx={{
              mt: 3,
              px: 4,
              py: 1.5,
              backgroundColor: '#FFB81C',
              color: '#000',
              fontWeight: 'bold',
              '&:hover': {
                backgroundColor: '#E6A319'
              }
            }}
          >
            Explore Menu
          </Button>
        </Container>
      </Box>

      {/* Categories Section */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography variant="h3" component="h2" textAlign="center" gutterBottom sx={{ fontWeight: 'bold' }}>
          Our Categories
        </Typography>
        <Typography variant="h6" textAlign="center" color="text.secondary" paragraph>
          Discover our wide range of delicious options
        </Typography>
        
        <Grid container spacing={3} sx={{ mt: 2 }}>
          {categories.map((category) => (
            <Grid item xs={12} sm={6} md={4} key={category.id}>
              <Card
                sx={{
                  cursor: 'pointer',
                  transition: 'transform 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 4
                  }
                }}
                onClick={() => navigate(`/menu/${category.id}`)}
              >
                <CardMedia
                  component="div"
                  sx={{
                    height: 200,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#f5f5f5'
                  }}
                >
                  {category.name === 'Premium Burgers' && <Fastfood sx={{ fontSize: 80, color: '#F1641C' }} />}
                  {category.name === 'BK Cafe' && <Restaurant sx={{ fontSize: 80, color: '#8B4513' }} />}
                  {category.name === 'Chicken Wings & Nuggets' && <LocalDining sx={{ fontSize: 80, color: '#FF6B35' }} />}
                  {category.name === 'Desserts' && <span style={{ fontSize: '60px' }}>🍰</span>}
                  {category.name === 'Sides & Beverages' && <span style={{ fontSize: '60px' }}>🥤</span>}
                </CardMedia>
                <CardContent>
                  <Typography variant="h6" component="h3" gutterBottom>
                    {category.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {category.description}
                  </Typography>
                  <Chip
                    label={`${category.productCount} items`}
                    size="small"
                    sx={{ mt: 1 }}
                  />
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Featured Products Section */}
      <Box sx={{ backgroundColor: '#f8f9fa', py: 6 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" component="h2" textAlign="center" gutterBottom sx={{ fontWeight: 'bold' }}>
            Featured Items
          </Typography>
          <Typography variant="h6" textAlign="center" color="text.secondary" paragraph>
            Our most popular and delicious offerings
          </Typography>
          
          <Grid container spacing={3} sx={{ mt: 2 }}>
            {featuredProducts.map((product) => (
              <Grid item xs={12} sm={6} md={4} key={product.id}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardMedia
                    component="div"
                    sx={{
                      height: 200,
                      backgroundColor: '#f5f5f5',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '60px'
                    }}
                    title={product.name}
                  >
                    🍔
                  </CardMedia>
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                      {product.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {product.description}
                    </Typography>
                    <Box display="flex" alignItems="center" justifyContent="space-between">
                      <Typography variant="h6" color="primary">
                        {formatPrice(product.finalPrice)}
                      </Typography>
                      {product.discountedPrice && (
                        <Typography variant="body2" sx={{ textDecoration: 'line-through', color: 'text.secondary' }}>
                          {formatPrice(product.price)}
                        </Typography>
                      )}
                    </Box>
                  </CardContent>
                  <CardActions>
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => navigate(`/product/${product.id}`)}
                      fullWidth
                    >
                      View Details
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
          
          <Box textAlign="center" sx={{ mt: 4 }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/menu')}
              sx={{ px: 4, py: 1.5 }}
            >
              View All Menu Items
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;