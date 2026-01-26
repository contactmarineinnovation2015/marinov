import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CallIcon from '@mui/icons-material/Call';
import Container from '@mui/material/Container';
import { useState } from 'react';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import DetailsCard from '../util/DetailsCard';



const productsData = [
  {
    id: 1,
    title: "Getting Started with React",
    image: "/images/TestImage.jpg",
    description: `React is a popular JavaScript library for building user interfaces.
It allows developers to create reusable UI components.
The component-based architecture makes applications easier to maintain.
State management helps keep data in sync with the UI.
React is widely used in modern web development. React is a popular JavaScript library for building user interfaces.
It allows developers to create reusable UI components.
The component-based architecture makes applications easier to maintain.
State management helps keep data in sync with the UI.
React is widely used in modern web development. React is a popular JavaScript library for building user interfaces.
It allows developers to create reusable UI components.
The component-based architecture makes applications easier to maintain.
State management helps keep data in sync with the UI.
React is widely used in modern web development. React is a popular JavaScript library for building user interfaces.
It allows developers to create reusable UI components.
The component-based architecture makes applications easier to maintain.
State management helps keep data in sync with the UI.
React is widely used in modern web development. React is a popular JavaScript library for building user interfaces.
It allows developers to create reusable UI components.
The component-based architecture makes applications easier to maintain.
State management helps keep data in sync with the UI.
React is widely used in modern web development. React is a popular JavaScript library for building user interfaces.
It allows developers to create reusable UI components.
The component-based architecture makes applications easier to maintain.
State management helps keep data in sync with the UI.
React is widely used in modern web development. React is a popular JavaScript library for building user interfaces.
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
  },
  {
    id: 3,
    title: "Understanding Material UI",
    image: "/images/TestImage.jpg",
    description: `Material UI is a React component library based on Google's Material Design.
It provides pre-built components that are customizable and responsive.
Themes allow you to control colors, typography, and spacing globally.
Material UI helps speed up development significantly.
It integrates seamlessly with React projects.`
  }
];

// const DetailsModal = (isOpen, detailItem) => {

//     const [openModal, setIsOpen] = useState(isOpen);

//     const handleClose = () => {
//         setIsOpen(!isOpen);
//     }

//     return (
//         <Modal
//             open={openModal}
//             onClose={handleClose}
//             aria-labelledby="modal-modal-title"
//             aria-describedby="modal-modal-description"
//             >
//             <Card sx={{ backgroundColor: '#0F2854', borderRadius: 3, width: '90%', padding: 1.5 }}>
//             <CardMedia
//                 component="img"
//                 image={detailItem.image}
//                 alt={detailItem.title}
//             />
//             <CardContent>
//                 <Typography gutterBottom variant="h5" component="div" style={{color: "#fff", marginTop: 13}}>
//                  {detailItem.title}
//                 </Typography>
//                 <Typography variant="body2" style={{color: "#D7D7D7"}} sx={{ color: 'text.secondary' }}>
//                  {detailItem.description}
//                 </Typography>
//             </CardContent>
//             <CardActions style={{marginBottom: '0.8rem'}}>
//                 <Button variant="contained" style={{backgroundColor: '#5E686D'}}>Read More</Button>
//             </CardActions>
//         </Card>
//         </Modal>
//     )
// }

// const DetailsCard = (detailItem) => {
//     const [data, setData] = useState({});
//     const [openModal, setDetailsModal] = useState(false);

//     return (
//     <Grid display={'flex'} justifyContent={'center'} size={{ xs: 12, sm: 4 }} marginTop={'1rem'} >
//         <Card sx={{ backgroundColor: '#0F2854', borderRadius: 3, width: '90%', padding: 1.5 }}>
//             <CardMedia
//                 component="img"
//                 image={detailItem.image}
//                 alt={detailItem.title}
//             />
//             <CardContent>
//                 <Typography gutterBottom variant="h5" component="div" style={{color: "#fff", marginTop: 13}}>
//                  {detailItem.title}
//                 </Typography>
//                 <Typography variant="body2" style={{color: "#D7D7D7"}} sx={{ color: 'text.secondary' }}>
//                  {detailItem.description}
//                 </Typography>
//             </CardContent>
//             <CardActions style={{marginBottom: '0.8rem'}}>
//                 <Button variant="contained" style={{backgroundColor: '#5E686D'}} onClick={() => setDetailsModal(true)}>Read More</Button>
//             </CardActions>
//         </Card>
//         <DetailsModal isOpen={openModal} detailItem={detailItem} />
//     </Grid>
//     );
// }

const Promotions = ({ref}) => {

    return (
        <Container sx={{py: 4}} ref={ref}>
            <h1 style={{marginTop: '3rem', color: '#1D546D', textAlign: 'center'}}>Explore More</h1>
            <p style={{lineHeight: 1.6, textAlign: 'center', fontWeight: 'bold', color: '#456882'}}>Deployment makes your application available to users. Build tools optimize the app for production. <br/> Platforms like Netlify and Vercel simplify deployment.</p>
            <Grid container spacing={2} marginTop={'3rem'}>
                {productsData.map((detailsCardItem) => <DetailsCard detailItem={detailsCardItem} />)}
            </Grid>
            <CardActions sx={{ justifyContent: "center" }}>
                <Button variant="contained" style={{backgroundColor: '#456882', borderWidth: 3, fontWeight: 'bold', marginTop: '6rem'}}>{`View More Products >`}</Button>
            </CardActions>
        </Container>
    );
}

export default Promotions;