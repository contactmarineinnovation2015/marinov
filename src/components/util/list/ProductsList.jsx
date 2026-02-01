import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CallIcon from '@mui/icons-material/Call';
import Container from '@mui/material/Container';
import { useEffect } from 'react';
import { Box, Button } from "@mui/material";


const productsData = [
  {
    id: 1,
    title: "Wartsila Navi-Sailor 4000 ECDIS",
    image: "/images/p1w",
    description: `Wärtsilä Navi-Sailor ECDIS works seamlessly with the Fleet Optimisation Solution (FOS), ensuring you stay ahead in the maritime world. Complement it with Navi-Planner software and dedicated hardware, and you will see even smoother connectivity and functionality. Navi-Sailor offers a flexible track for the future S-100 upgrades that won’t require you to replace the hardware: our current solutions are S-100 ready. This will elevate your ECDIS near to being a comprehensive Fleet Operation System. The Navi-Sailor delivers enhanced situational awareness through high-resolution chart displays, real-time weather integration, and comprehensive voyage management tools.`
  },
  {
    id: 2,
    title: "Wartsila Vessel Traffic Management System",
    image: "/images/p1.jpg",
    description: `Advanced vessel traffic management solution designed to enhance maritime safety and operational efficiency in busy waterways. This comprehensive system provides real-time vessel tracking, collision avoidance, and traffic coordination capabilities, enabling port authorities and maritime operators to optimize vessel movements while maintaining the highest safety standards. Features integrated radar tracking, AIS data processing, and intelligent traffic flow management.`
  },
  {
    id: 1,
    title: "Enamor Sea Performer",
    image: "/images/p3.jpg",
    description: 'Professional-grade marine navigation system engineered for optimal performance in challenging maritime environments. The Sea Performer integrates multiple navigation sensors and provides reliable positioning data, route optimization, and comprehensive vessel monitoring capabilities. Built with robust maritime-grade components to ensure continuous operation in harsh sea conditions.'
  },
  {
    id: 1,
    title: "Danelec Voyage Data Recorder",
    image: "/images/p4.png",
    description: `IMO-compliant Voyage Data Recorder (VDR) system that captures and stores critical vessel operational data for safety analysis and incident investigation. This advanced recording system continuously monitors bridge audio, radar images, ship position, and key operational parameters, providing essential data for maritime safety enhancement and regulatory compliance.`
  },
  {
    id: 1,
    title: "Hensoldt Kelvin Hughes S-Band Navigation radar",
    image: "/images/p5.png",
    description: `High-performance marine radar system delivering exceptional target detection and tracking capabilities. The SharpEye technology provides superior clutter suppression and target discrimination, enabling reliable navigation in challenging weather conditions and congested waters. Features advanced signal processing for enhanced maritime domain awareness.`
  },
  {
    id: 1,
    title: "Hensoldt Manta NEO X- Band Navigation Radar",
    image: "/images/p6.jpg",
    description: `Next-generation navigation radar system combining solid-state technology with advanced target processing capabilities. The Manta NEO delivers reliable short and medium-range detection with low maintenance requirements and enhanced environmental performance. Designed for professional maritime applications requiring precision navigation support..`
  },
  {
    id: 1,
    title: "ShipIn's FleetVision™",
    image: "/images/p7.png",
    description: `Revolutionary AI-powered maritime surveillance platform that transforms traditional vessel monitoring into intelligent fleet management. FleetVision connects ship-to-shore operations through advanced computer vision technology, providing real-time alerts and analytics from onboard camera systems. This innovative solution enhances safety, security, and operational efficiency by converting thousands of hours of footage into actionable intelligence for seafarers, fleet managers, and vessel owners.`
  },
  {
    id: 1,
    title: "MedAssist Mobile Device Management / Hardware lease",
    image: "/images/p8.png",
    description: `Comprehensive mobile device management solution tailored for maritime healthcare applications. This service provides secure deployment and management of medical devices aboard vessels, ensuring reliable access to digital health tools while maintaining data security and regulatory compliance. Includes hardware leasing options for flexible fleet deployment.`
  },
  {
    id: 1,
    title: "MedAssist Heart App",
    image: "/images/p9.png",
    description: `Specialized cardiovascular monitoring application designed for maritime healthcare environments. The Heart App provides advanced cardiac assessment tools, enabling onboard medical personnel to conduct comprehensive heart health evaluations. Features telemedicine integration for remote consultation capabilities during voyages.`
  },
  {
    id: 1,
    title: "MedAssist Live App",
    image: "/images/p10.png",
    description: `Real-time medical monitoring and consultation platform connecting vessel medical facilities with shore-based healthcare professionals. MedAssist Live enables immediate medical support through video consultations, vital sign monitoring, and emergency medical guidance, ensuring optimal healthcare delivery in maritime environments.`
  },
  {
    id: 1,
    title: "LLJIN and Co. CCTV System",
    image: "/images/p11.jpg",
    description: `Comprehensive maritime surveillance solution designed for vessel security and operational monitoring. This marine-grade CCTV system provides 24/7 visual monitoring of critical vessel areas, featuring weather-resistant cameras, intelligent motion detection, and remote viewing capabilities. Enhanced security features ensure vessel protection while supporting operational efficiency.`
  },
  {
    id: 1,
    title: "VSTEP Response Simulator",
    image: "/images/p12.jpg",
    description: `Advanced maritime emergency response training simulator providing realistic scenario-based learning experiences. This sophisticated system enables comprehensive training for emergency situations, vessel handling, and crisis management in a controlled environment. Features high-fidelity simulation technology for enhanced training effectiveness and crew preparedness..`
  },
  {
    id: 1,
    title: "MedAssist Skills App",
    image: "/images/p13.png",
    description: `Interactive medical training platform designed to enhance healthcare capabilities aboard vessels. This comprehensive application provides medical procedure training, emergency response protocols, and continuing education resources for maritime medical personnel. Features simulation-based learning and certification tracking capabilities.`
  },
  {
    id: 1,
    title: "XC Network System",
    image: "/images/p14.jpg",
    description: `Integrated communication and networking solution designed for reliable ship-to-shore connectivity. The XC Network System provides seamless data transmission, voice communications, and internet connectivity for maritime operations. Features redundant communication pathways and maritime-grade hardware for continuous operational support.`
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

const ProductsList = ({ref}) => {

    const openInquireNow = () => {
        window.location.href = "mailto:info@marinov.com.sg?subject=Product Inquiry&body="
    }

    useEffect(() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }, [])

    return (
        <Container sx={{py: 4}} ref={ref}>
            <h1 style={{marginTop: '3rem', color: '#1D546D', textAlign: 'center'}}>Our Full Range of Products</h1>
            <p style={{lineHeight: 1.6, textAlign: 'center', fontWeight: 'bold', color: '#456882'}}>Advanced Maritime Solutions for Enhanced Safety & Performance</p>
            <Grid container spacing={2} marginTop={'3rem'}>
                {productsData.map((detailsCardItem) => detailsCard(detailsCardItem))}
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
                <Button onClick={() => openInquireNow()} variant="contained" size="large" style={{backgroundColor: '#456882'}} >
                    Inquire Now
                </Button>
            </Box>
        </Container>
    );
}

export default ProductsList;