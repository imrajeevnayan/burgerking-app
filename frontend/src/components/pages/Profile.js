import React from 'react';
import { Container, Typography, Paper, Box, Alert } from '@mui/material';

const Profile = () => {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={2} sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom>
          User Profile
        </Typography>
        <Alert severity="info">
          Profile management functionality coming soon! This will include order history and account settings.
        </Alert>
      </Paper>
    </Container>
  );
};

export default Profile;