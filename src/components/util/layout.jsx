import React from "react";
import { Grid, Box, Typography, Paper, List, ListItem, ListItemText, Container } from "@mui/material";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

export default function LayoutSection({ref}) {
  return (
    // <Paper sx={{ p: { xs: 2, sm: 4 }, maxWidth: 1200, mx: "auto", mt: 4 }}>
    <Container ref={ref}>
      <Grid container spacing={8} alignItems="center" marginTop={'6rem'}>
        {/* Left: Image */}
        <Grid size={{ xs: 12, sm: 6, xl: 4 }}>
          <Box
            component="img"
            src="/images/About.png" // replace with your image path
            alt="Sample"
            sx={{
              width: "100%",
            }}
          />
        </Grid>
        {/* Right: Text content */}
        <Grid size={{ xs: 12, sm: 6, xl: 4 }}>
          <Typography variant="h3" gutterBottom style={{color: '#1D546D'}}>
            This is something we do
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.7, color: '#456882', fontWeight: 'normal' }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. 
            Nisi ut aliquip ex ea commodo consequat. 
            Duis aute irure dolor in reprehenderit in voluptate velit esse.
          </Typography>

          <List sx={{ pl: 2 }}>
            <ListItem>
              <CheckCircleIcon style={{marginRight: 10, color: '#B31312'}} /><ListItemText slotProps={{ primary: {fontWeight: 'bolder'} }} style={{color: '#456882', fontWeight: 'bold'}} primary="First important point" />
            </ListItem>
            <ListItem>
              <CheckCircleIcon style={{marginRight: 10, color: '#B31312'}} /><ListItemText primaryTypographyProps={{ fontWeight: 'bolder' }} style={{color: '#456882', fontWeight: 'bold'}} primary="Second key highlight" />
            </ListItem>
            <ListItem>
              <CheckCircleIcon style={{marginRight: 10, color: '#B31312'}} /><ListItemText primaryTypographyProps={{ fontWeight: 'bolder' }} style={{color: '#456882', fontWeight: 'bold'}} primary="Third amazing feature" />
            </ListItem>
          </List>
        </Grid>
      </Grid>

      <Grid container spacing={8} alignItems="center" marginTop={'6rem'}>
        {/* Left: Image */}
        
        {/* Right: Text content */}
        <Grid size={{ xs: 12, sm: 6, xl: 4 }}>
          <Typography variant="h3" gutterBottom style={{color: '#1D546D'}}>
            This is something we do
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.7, color: '#456882', fontWeight: 'normal' }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. 
            Nisi ut aliquip ex ea commodo consequat. 
            Duis aute irure dolor in reprehenderit in voluptate velit esse.
          </Typography>

          <List sx={{ pl: 2 }}>
            <ListItem>
              <CheckCircleIcon style={{marginRight: 10, color: '#B31312'}} /><ListItemText slotProps={{ primary: {fontWeight: 'bolder'} }} style={{color: '#456882', fontWeight: 'bold'}} primary="First important point" />
            </ListItem>
            <ListItem>
              <CheckCircleIcon style={{marginRight: 10, color: '#B31312'}} /><ListItemText primaryTypographyProps={{ fontWeight: 'bolder' }} style={{color: '#456882', fontWeight: 'bold'}} primary="Second key highlight" />
            </ListItem>
            <ListItem>
              <CheckCircleIcon style={{marginRight: 10, color: '#B31312'}} /><ListItemText primaryTypographyProps={{ fontWeight: 'bolder' }} style={{color: '#456882', fontWeight: 'bold'}} primary="Third amazing feature" />
            </ListItem>
          </List>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, xl: 4 }}>
          <Box
            component="img"
            src="/images/About1.avif" // replace with your image path
            alt="Sample"
            sx={{
              width: "100%",
            }}
          />
        </Grid>
      </Grid>

      <Grid container spacing={8} alignItems="center" marginTop={'6rem'}>
        {/* Left: Image */}
        <Grid size={{ xs: 12, sm: 6, xl: 4 }}>
          <Box
            component="img"
            src="/images/About2.avif" // replace with your image path
            alt="Sample"
            sx={{
              width: "100%",
            }}
          />
        </Grid>
        {/* Right: Text content */}
        <Grid size={{ xs: 12, sm: 6, xl: 4 }}>
          <Typography variant="h3" gutterBottom style={{color: '#1D546D'}}>
            This is something we do
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.7, color: '#456882', fontWeight: 'normal' }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. 
            Nisi ut aliquip ex ea commodo consequat. 
            Duis aute irure dolor in reprehenderit in voluptate velit esse.
          </Typography>

          <List sx={{ pl: 2 }}>
            <ListItem>
              <CheckCircleIcon style={{marginRight: 10, color: '#B31312'}} /><ListItemText slotProps={{ primary: {fontWeight: 'bolder'} }} style={{color: '#456882', fontWeight: 'bold'}} primary="First important point" />
            </ListItem>
            <ListItem>
              <CheckCircleIcon style={{marginRight: 10, color: '#B31312'}} /><ListItemText primaryTypographyProps={{ fontWeight: 'bolder' }} style={{color: '#456882', fontWeight: 'bold'}} primary="Second key highlight" />
            </ListItem>
            <ListItem>
              <CheckCircleIcon style={{marginRight: 10, color: '#B31312'}} /><ListItemText primaryTypographyProps={{ fontWeight: 'bolder' }} style={{color: '#456882', fontWeight: 'bold'}} primary="Third amazing feature" />
            </ListItem>
          </List>
        </Grid>
      </Grid>
    </Container>
    // </Paper>
  );
}
