import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CallIcon from '@mui/icons-material/Call';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Grid, Box, Typography, Paper, List, ListItem, ListItemText, Container } from "@mui/material";


const servicesData = [
  {
    id: 1,
    title: "Getting Started with React",
    image: "/images/TestImage.jpg",
    description: `React is a popular JavaScript library for building user interfaces.
It allows developers to create reusable UI components.
The component-based architecture makes applications easier to maintain.
State management helps keep data in sync with the UI.
React is widely used in modern web development.`
  },
  {
    id: 2,
    title: "Understanding Material UI",
    image: "/images/TestImage.jpg",
    description: `Material UI is a React component library based on Google's Material Design.
It provides pre-built components that are customizable and responsive.
Themes allow you to control colors, typography, and spacing globally.
Material UI helps speed up development significantly.
It integrates seamlessly with React projects.`
  }
];

const detailsCard = (detailItem) => {
    return (
    <Grid display={'flex'} justifyContent={'center'} size={{ xs: 12 }} marginTop={'1rem'} >
        <Card sx={{ backgroundColor: '#0F2854', borderRadius: 3, width: '75%', padding: 1.5 }}>
            <Grid container spacing={2}>
                <Grid size={{ xs: 4 }}>
                    <CardMedia
                        component="img"
                        image={detailItem.image}
                        alt={detailItem.title}
                    />
                </Grid>
                <Grid size={{ xs: 8 }}>
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div" style={{color: "#fff", marginTop: 13}}>
                        {detailItem.title}
                        </Typography>
                        <Typography variant="body2" style={{color: "#D7D7D7"}} sx={{ color: 'text.secondary' }}>
                        {detailItem.description}
                        </Typography>
                    </CardContent>
                </Grid>
            </Grid>
        </Card>
    </Grid>
    );
}

const Services = () => {
    return (
        <Container sx={{py: 4}}>
            <h1 style={{marginTop: '3rem', color: '#1D546D', textAlign: 'center'}}>Our Services</h1>
            <Container>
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
                    <Grid container>
                        <Grid size={{ xs: 6 }}>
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
                        <Grid size={{ xs: 6 }}>
                            <Card style={{height: '10rem', borderRadius: '0.8rem'}}>
                                <CardContent>
                                    <CardContent>
                                        <Typography gutterBottom variant="h4" component="div" style={{color: "#000", textAlign: 'center'}}>
                                          10+
                                        </Typography>
                                        <Typography gutterBottom variant="h6" component="div" style={{color: "grey"}}>
                                          Years of Experience
                                        </Typography>
                                    </CardContent>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                    </Grid>
                </Grid>
            </Container>
            <Grid container spacing={2} marginTop={'7rem'}>
                {servicesData.map((detailsCardItem) => detailsCard(detailsCardItem))}
            </Grid>
        </Container>
    );
}

export default Services;