import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Paper,
  Box,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Button,
  Grid,
  Divider,
  Chip,
  TextField
} from '@mui/material';
import { Add, Remove, Delete, ShoppingCartCheckout } from '@mui/icons-material';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeFromCart, getCartSummary, clearCart } = useCart();
  const { isAuthenticated } = useAuth();

  const summary = getCartSummary();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(price);
  };

  const handleCheckout = () => {
    if (!isAuthenticated()) {
      navigate('/login', { state: { from: { pathname: '/cart' } } });
      return;
    }
    navigate('/checkout');
  };

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      clearCart();
    }
  };

  if (cart.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 8 }}>
        <Paper elevation={2} sx={{ p: 4, textAlign: 'center' }}>
          <ShoppingCart sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h5" gutterBottom>
            Your cart is empty
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            Looks like you haven't added any items to your cart yet.
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/menu')}
            sx={{ mt: 2 }}
          >
            Browse Menu
          </Button>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
        Shopping Cart
      </Typography>

      <Grid container spacing={4}>
        {/* Cart Items */}
        <Grid item xs={12} md={8}>
          <Paper elevation={2}>
            <Box p={3}>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6">
                  Cart Items ({cart.length})
                </Typography>
                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  onClick={handleClearCart}
                  startIcon={<Delete />}
                >
                  Clear Cart
                </Button>
              </Box>

              <Divider sx={{ mb: 2 }} />

              <List>
                {cart.map((item) => (
                  <React.Fragment key={item.id}>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemText
                        primary={
                          <Box display="flex" alignItems="center" gap={1}>
                            <Typography variant="h6">
                              {item.product.name}
                            </Typography>
                            {item.product.isFeatured && (
                              <Chip label="Featured" size="small" color="secondary" />
                            )}
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              {item.product.description}
                            </Typography>
                            {item.specialInstructions && (
                              <Typography variant="caption" color="primary">
                                Note: {item.specialInstructions}
                              </Typography>
                            )}
                            <Typography variant="h6" color="primary" sx={{ mt: 1 }}>
                              {formatPrice(item.unitPrice)} each
                            </Typography>
                          </Box>
                        }
                      />
                      
                      <ListItemSecondaryAction>
                        <Box display="flex" alignItems="center" gap={1}>
                          <IconButton
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            size="small"
                          >
                            <Remove />
                          </IconButton>
                          
                          <TextField
                            value={item.quantity}
                            onChange={(e) => {
                              const qty = parseInt(e.target.value) || 1;
                              updateQuantity(item.id, qty);
                            }}
                            size="small"
                            sx={{ width: 60 }}
                            inputProps={{ 
                              min: 1,
                              style: { textAlign: 'center' }
                            }}
                          />
                          
                          <IconButton
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            size="small"
                          >
                            <Add />
                          </IconButton>
                          
                          <IconButton
                            onClick={() => removeFromCart(item.id)}
                            color="error"
                            size="small"
                          >
                            <Delete />
                          </IconButton>
                        </Box>
                        
                        <Typography 
                          variant="h6" 
                          sx={{ mt: 1, textAlign: 'right' }}
                        >
                          {formatPrice(item.totalPrice)}
                        </Typography>
                      </ListItemSecondaryAction>
                    </ListItem>
                    <Divider />
                  </React.Fragment>
                ))}
              </List>
            </Box>
          </Paper>
        </Grid>

        {/* Order Summary */}
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3, position: 'sticky', top: 20 }}>
            <Typography variant="h6" gutterBottom>
              Order Summary
            </Typography>
            
            <Divider sx={{ mb: 2 }} />

            <Box mb={2}>
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography>Subtotal ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)</Typography>
                <Typography>{formatPrice(summary.subtotal)}</Typography>
              </Box>
              
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography>Tax (GST 18%)</Typography>
                <Typography>{formatPrice(summary.tax)}</Typography>
              </Box>
              
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography>Delivery Fee</Typography>
                <Typography color={summary.deliveryFee === 0 ? 'success.main' : 'text.primary'}>
                  {summary.deliveryFee === 0 ? 'FREE' : formatPrice(summary.deliveryFee)}
                </Typography>
              </Box>
              
              {summary.deliveryFee === 0 && (
                <Typography variant="caption" color="success.main">
                  🎉 Free delivery on orders above ₹500!
                </Typography>
              )}
            </Box>

            <Divider sx={{ mb: 2 }} />

            <Box display="flex" justifyContent="space-between" mb={3}>
              <Typography variant="h6">Total</Typography>
              <Typography variant="h6" color="primary">
                {formatPrice(summary.grandTotal)}
              </Typography>
            </Box>

            <Button
              variant="contained"
              size="large"
              fullWidth
              onClick={handleCheckout}
              sx={{ py: 1.5 }}
            >
              Proceed to Checkout
            </Button>

            <Button
              variant="outlined"
              fullWidth
              sx={{ mt: 2 }}
              onClick={() => navigate('/menu')}
            >
              Continue Shopping
            </Button>

            <Box mt={3} p={2} sx={{ backgroundColor: '#f8f9fa', borderRadius: 1 }}>
              <Typography variant="body2" color="text.secondary">
                💳 Secure checkout with multiple payment options
              </Typography>
              <Typography variant="body2" color="text.secondary">
                🚚 Free delivery on orders above ₹500
              </Typography>
              <Typography variant="body2" color="text.secondary">
                ⚡ Estimated delivery: 30-45 minutes
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Cart;