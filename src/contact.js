import React from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Link
} from '@mui/material';

const Contact = () => {
  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Contact Information
      </Typography>

      <Card sx={{ maxWidth: 600, mx: 'auto', mt: 3, backgroundColor: '#f8f9fa' }}>
        <CardContent>
          <Typography variant="body1" gutterBottom>
            <strong>Name:</strong> Vishu
          </Typography>
          <Typography variant="body1" gutterBottom>
            <strong>Email:</strong> vishu@example.com
          </Typography>
          <Typography variant="body1" gutterBottom>
            <strong>Phone:</strong> +91-9876543210
          </Typography>
          <Typography variant="body1" gutterBottom>
            <strong>LinkedIn:</strong>{' '}
            <Link href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener">
              linkedin.com/in/yourprofile
            </Link>
          </Typography>
          <Typography variant="body1" gutterBottom>
            <strong>GitHub:</strong>{' '}
            <Link href="https://github.com/yourusername" target="_blank" rel="noopener">
              github.com/yourusername
            </Link>
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
};

export default Contact;
