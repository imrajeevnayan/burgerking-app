import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  Box,
  Chip,
  CircularProgress,
  Alert,
  TextField,
  InputAdornment
} from '@mui/material';
import { Add, Remove } from '@mui/icons-material';
import { productAPI } from '../../services/api';
import { useCart } from '../../context/CartContext';
import { toast } from 'react-toastify';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getProductById(id);
      setProduct(response.data);
    } catch (err) {
      setError('Product not found');
      console.error('Error loading product:', err);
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

  const handleAddToCart = () => {
    addToCart(product, quantity, specialInstructions);
    toast.success(`${quantity} x ${product.name} added to cart!`, {
      position: "bottom-right",
      autoClose: 2000,
    });
    navigate('/cart');
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (error || !product) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">
          {error || 'Product not found'}
        </Alert>
        <Button onClick={() => navigate('/menu')} sx={{ mt: 2 }}>
          Back to Menu
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardMedia
              component="div"
              sx={{
                height: 400,
                backgroundColor: '#f5f5f5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '120px'
              }}
              title={product.name}
            >
              🍔
            </CardMedia>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
            {product.name}
          </Typography>
          
          {product.isFeatured && (
            <Chip label="Featured" color="secondary" sx={{ mb: 2 }} />
          )}
          
          <Typography variant="h5" color="primary" gutterBottom>
            {formatPrice(product.finalPrice)}
            {product.discountedPrice && (
              <Typography 
                component="span" 
                variant="h6" 
                sx={{ ml: 2, textDecoration: 'line-through', color: 'text.secondary' }}
              >
                {formatPrice(product.price)}
              </Typography>
            )}
          </Typography>
          
          <Typography variant="body1" paragraph>
            {product.description}
          </Typography>
          
          {product.ingredients && (
            <Box mb={2}>
              <Typography variant="h6" gutterBottom>Ingredients:</Typography>
              <Typography variant="body2" color="text.secondary">
                {product.ingredients}
              </Typography>
            </Box>
          )}
          
          {product.allergens && (
            <Box mb={2}>
              <Typography variant="h6" gutterBottom>Allergens:</Typography>
              <Typography variant="body2" color="error">
                {product.allergens}
              </Typography>
            </Box>
          )}
          
          <Box display="flex" alignItems="center" gap={2} mb={3}>
            <Typography variant="h6">Quantity:</Typography>
            <Box display="flex" alignItems="center">
              <IconButton onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                <Remove />
              </IconButton>
              <TextField
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                size="small"
                sx={{ width: 80 }}
                inputProps={{ min: 1 }}
              />
              <IconButton onClick={() => setQuantity(quantity + 1)}>
                <Add />
              </IconButton>
            </Box>
          </Box>
          
          <TextField
            fullWidth
            label="Special Instructions (Optional)"
            multiline
            rows={3}
            value={specialInstructions}
            onChange={(e) => setSpecialInstructions(e.target.value)}
            sx={{ mb: 3 }}
            placeholder="e.g., extra crispy, no onions, etc."
          />
          
          <Button
            variant="contained"
            size="large"
            fullWidth
            onClick={handleAddToCart}
            disabled={!product.isAvailable}
            sx={{ py: 1.5 }}
          >
            Add {quantity} to Cart - {formatPrice(product.finalPrice * quantity)}
          </Button>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ProductDetails;