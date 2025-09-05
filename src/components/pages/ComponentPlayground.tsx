import React from 'react';
import { Box, Typography, Container, Paper, Grid } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  margin: theme.spacing(2, 0),
  border: `1px solid ${theme.palette.divider}`,
}));

const ComponentPlayground: React.FC = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        RO-HOME Component Playground
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Development environment for testing master theme components and variations
      </Typography>

      <Grid container spacing={3}>
        {/* Button Components Section */}
        <Grid item xs={12} md={6}>
          <StyledPaper>
            <Typography variant="h5" gutterBottom>
              Button Components
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              Various button styles for different site variations
            </Typography>
            {/* Button components will be added here */}
            <Box sx={{ p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Button components placeholder
              </Typography>
            </Box>
          </StyledPaper>
        </Grid>

        {/* Color Theme Section */}
        <Grid item xs={12} md={6}>
          <StyledPaper>
            <Typography variant="h5" gutterBottom>
              Color Themes
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              Color palette variations for different brands
            </Typography>
            {/* Color theme components will be added here */}
            <Box sx={{ p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Color theme components placeholder
              </Typography>
            </Box>
          </StyledPaper>
        </Grid>

        {/* Footer Components Section */}
        <Grid item xs={12} md={6}>
          <StyledPaper>
            <Typography variant="h5" gutterBottom>
              Footer Components
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              Footer navigation and social media integration
            </Typography>
            {/* Footer components will be added here */}
            <Box sx={{ p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Footer components placeholder
              </Typography>
            </Box>
          </StyledPaper>
        </Grid>

        {/* Layout Components Section */}
        <Grid item xs={12} md={6}>
          <StyledPaper>
            <Typography variant="h5" gutterBottom>
              Layout Components
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              Responsive grid and container systems
            </Typography>
            {/* Layout components will be added here */}
            <Box sx={{ p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Layout components placeholder
              </Typography>
            </Box>
          </StyledPaper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ComponentPlayground;
