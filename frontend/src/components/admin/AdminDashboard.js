import React from 'react';
import { Container, Typography, Paper, Box, Alert } from '@mui/material';

const AdminDashboard = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper elevation={2} sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom>
          Admin Dashboard
        </Typography>
        <Alert severity="info">
          Admin panel functionality coming soon! This will include product management, order tracking, and user management.
        </Alert>
      </Paper>
    </Container>
  );
};

export default AdminDashboard;