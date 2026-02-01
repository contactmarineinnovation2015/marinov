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
import { useEffect, useLayoutEffect } from 'react';
import { useLocation } from 'wouter';


const servicesData = [
   {
    id: 1,
    title: "Servicing of Navigation Equipment",
    image: "/images/se1.jpg",
    description: `Marine Innovation delivers expert repair services for comprehensive navigation and marine equipment. Our skilled technicians specialize in handling a wide range of devices in radar systems, GPS units, communication devices, and autopilot systems, ensuring reliable and timely repairs that keep your maritime equipment operating at peak performance.`
  },
  {
    id: 2,
    title: "Servicing of Communication Equipment",
    image: "/images/se2.jpg",
    description: `Marine Innovation provides expert repair services for marine communication equipment. Our experienced technicians specialize in handling a wide range of devices including VHF radios, satellite communication systems, and onboard intercoms, delivering reliable repairs to ensure seamless maritime communications.`
  }
];

const detailsCard = (detailItem) => {
    return (
    <Grid display={'flex'} justifyContent={'center'} size={{ xs: 12 }} marginTop={'1rem'} >
        <Card sx={{ backgroundColor: '#0F2854', borderRadius: 3, width: '75%', padding: 1.5 }}>
            <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 4 }}>
                    <CardMedia
                        component="img"
                        image={detailItem.image}
                        height={'100%'}
                        alt={detailItem.title}
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 8 }}>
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

const ServicesList = () => {

    const openInquireNow = () => {
        window.location.href = "mailto:info@marinov.com.sg?subject=Service Inquiry&body="
    }

    useEffect(() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }, [])

    return (
        <Container sx={{py: 4}}>
            <h1 style={{marginTop: '3rem', color: '#1D546D', textAlign: 'center'}}>Our Services</h1>
            
            <Grid container spacing={2} marginTop={'7rem'}>
                {servicesData.map((detailsCardItem) => detailsCard(detailsCardItem))}
            </Grid>
            <Box
                sx={{
                position: "fixed",
                bottom: 16,
                left: 0,
                right: 20,
                display: "flex",
                justifyContent: "flex-end",
                zIndex: 1000,
                }}
            >
                <Button onClick={() => openInquireNow()} variant="contained" size="large" style={{backgroundColor: "#456882"}} >
                    Inquire Now
                </Button>
            </Box>
        </Container>
    );
}

export default ServicesList;