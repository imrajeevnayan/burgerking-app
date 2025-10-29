import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
  Chip,
  Box,
  CircularProgress,
  Alert,
  TextField,
  InputAdornment,
  Tabs,
  Tab
} from '@mui/material';
import { Search, Add, Remove } from '@mui/icons-material';
import { productAPI, categoryAPI } from '../../services/api';
import { useCart } from '../../context/CartContext';
import { toast } from 'react-toastify';

const Menu = () => {
  const { categoryId } = useParams();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(categoryId || 'all');
  const [searchTerm, setSearchTerm] = useState(searchQuery);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState(0);

  const { addToCart } = useCart();

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    setSelectedCategory(categoryId || 'all');
    filterProducts();
  }, [products, selectedCategory, searchTerm, searchQuery]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [productsResponse, categoriesResponse] = await Promise.all([
        productAPI.getAvailableProducts(),
        categoryAPI.getActiveCategories()
      ]);
      
      setProducts(productsResponse.data);
      setCategories(categoriesResponse.data);
    } catch (err) {
      setError('Failed to load menu items. Please try again.');
      console.error('Error loading data:', err);
    } finally {
      setLoading(false);
    }
  };

  const filterProducts = () => {
    let filtered = [...products];

    // Filter by category
    if (selectedCategory && selectedCategory !== 'all') {
      filtered = filtered.filter(product => 
        product.category?.id === parseInt(selectedCategory)
      );
    }

    // Filter by search term
    if (searchTerm || searchQuery) {
      const query = searchTerm || searchQuery;
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(price);
  };

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    toast.success(`${product.name} added to cart!`, {
      position: "bottom-right",
      autoClose: 2000,
    });
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const getCategoriesForTabs = () => {
    return [{ id: 'all', name: 'All Items' }, ...categories];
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
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', textAlign: 'center' }}>
        Our Menu
      </Typography>
      
      {/* Search Bar */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'center' }}>
        <TextField
          placeholder="Search for delicious items..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          size="large"
          sx={{ maxWidth: 400, width: '100%' }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {/* Category Tabs */}
      <Box sx={{ mb: 4 }}>
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            '& .MuiTab-root': {
              minWidth: 120,
            }
          }}
        >
          {getCategoriesForTabs().map((category) => (
            <Tab
              key={category.id}
              label={category.name}
              onClick={() => setSelectedCategory(category.id)}
            />
          ))}
        </Tabs>
      </Box>

      {/* Products Grid */}
      <Grid container spacing={3}>
        {filteredProducts.length === 0 ? (
          <Grid item xs={12}>
            <Box textAlign="center" py={8}>
              <Typography variant="h6" color="text.secondary">
                No products found
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Try adjusting your search or category filter
              </Typography>
            </Box>
          </Grid>
        ) : (
          filteredProducts.map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                {/* Product Image */}
                <CardMedia
                  component="div"
                  sx={{
                    height: 200,
                    backgroundColor: '#f5f5f5',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '80px',
                    position: 'relative'
                  }}
                  title={product.name}
                >
                  {product.isFeatured && (
                    <Chip
                      label="Featured"
                      size="small"
                      color="secondary"
                      sx={{
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        fontWeight: 'bold'
                      }}
                    />
                  )}
                  🍔
                </CardMedia>

                {/* Product Details */}
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" component="h3" gutterBottom>
                    {product.name}
                  </Typography>
                  
                  <Typography 
                    variant="body2" 
                    color="text.secondary" 
                    sx={{ 
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      mb: 2
                    }}
                  >
                    {product.description}
                  </Typography>

                  {/* Price */}
                  <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                    <Typography variant="h6" color="primary" fontWeight="bold">
                      {formatPrice(product.finalPrice)}
                    </Typography>
                    {product.discountedPrice && (
                      <Box display="flex" flexDirection="column" alignItems="flex-end">
                        <Typography 
                          variant="body2" 
                          sx={{ textDecoration: 'line-through', color: 'text.secondary' }}
                        >
                          {formatPrice(product.price)}
                        </Typography>
                        <Typography variant="caption" color="success.main">
                          Save {formatPrice(product.price - product.finalPrice)}
                        </Typography>
                      </Box>
                    )}
                  </Box>

                  {/* Category */}
                  {product.category && (
                    <Chip
                      label={product.category.name}
                      size="small"
                      variant="outlined"
                      sx={{ mb: 1 }}
                    />
                  )}

                  {/* Availability */}
                  <Typography 
                    variant="caption" 
                    color={product.isAvailable ? 'success.main' : 'error.main'}
                  >
                    {product.isAvailable ? 'Available' : 'Out of Stock'}
                  </Typography>
                </CardContent>

                {/* Actions */}
                <CardActions>
                  <Button
                    variant="outlined"
                    size="small"
                    fullWidth
                    disabled={!product.isAvailable}
                    onClick={() => handleAddToCart(product)}
                    startIcon={<Add />}
                  >
                    Add to Cart
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))
        )}
      </Grid>

      {/* Results Count */}
      {filteredProducts.length > 0 && (
        <Box textAlign="center" mt={4}>
          <Typography variant="body2" color="text.secondary">
            Showing {filteredProducts.length} items
          </Typography>
        </Box>
      )}
    </Container>
  );
};

export default Menu;