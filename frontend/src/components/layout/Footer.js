import React from 'react';
import { Box, Container, Grid, Typography, Link, IconButton } from '@mui/material';
import { Facebook, Twitter, Instagram, YouTube } from '@mui/icons-material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#2E2E2E',
        color: 'white',
        py: 4,
        mt: 'auto'
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              About Burger King
            </Typography>
            <Typography variant="body2" paragraph>
              Home of the flame-grilled Whopper and delicious fast food. 
              Serving fresh, quality meals since 1954.
            </Typography>
            <Box>
              <IconButton color="inherit" aria-label="Facebook">
                <Facebook />
              </IconButton>
              <IconButton color="inherit" aria-label="Twitter">
                <Twitter />
              </IconButton>
              <IconButton color="inherit" aria-label="Instagram">
                <Instagram />
              </IconButton>
              <IconButton color="inherit" aria-label="YouTube">
                <YouTube />
              </IconButton>
            </Box>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              Quick Links
            </Typography>
            <Link href="/menu" color="inherit" display="block" underline="hover">
              Menu
            </Link>
            <Link href="/about" color="inherit" display="block" underline="hover">
              About Us
            </Link>
            <Link href="/contact" color="inherit" display="block" underline="hover">
              Contact
            </Link>
            <Link href="/nutrition" color="inherit" display="block" underline="hover">
              Nutrition Info
            </Link>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              Customer Service
            </Typography>
            <Link href="/help" color="inherit" display="block" underline="hover">
              Help Center
            </Link>
            <Link href="/feedback" color="inherit" display="block" underline="hover">
              Feedback
            </Link>
            <Link href="/locations" color="inherit" display="block" underline="hover">
              Find a Store
            </Link>
            <Link href="/careers" color="inherit" display="block" underline="hover">
              Careers
            </Link>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              Legal
            </Typography>
            <Link href="/privacy" color="inherit" display="block" underline="hover">
              Privacy Policy
            </Link>
            <Link href="/terms" color="inherit" display="block" underline="hover">
              Terms of Service
            </Link>
            <Link href="/cookies" color="inherit" display="block" underline="hover">
              Cookie Policy
            </Link>
            <Link href="/accessibility" color="inherit" display="block" underline="hover">
              Accessibility
            </Link>
          </Grid>
        </Grid>
        
        <Box mt={3} pt={3} borderTop={1} borderColor="rgba(255,255,255,0.1)">
          <Grid container justifyContent="space-between" alignItems="center">
            <Grid item>
              <Typography variant="body2">
                © 2024 Burger King Corporation. All rights reserved.
              </Typography>
            </Grid>
            <Grid item>
              <Typography variant="body2">
                Made with ❤️ by MiniMax Agent
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;