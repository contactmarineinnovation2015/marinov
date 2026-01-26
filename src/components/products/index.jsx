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


const productsData = [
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
    <Grid display={'flex'} justifyContent={'center'} size={{ xs: 12, sm: 6, xl: 4 }} marginTop={'1rem'} >
        <Card sx={{ backgroundColor: '#0F2854', borderRadius: 3, width: '75%', padding: 1.5 }}>
            <CardMedia
                component="img"
                image={detailItem.image}
                alt={detailItem.title}
            />
            <CardContent>
                <Typography gutterBottom variant="h5" component="div" style={{color: "#fff", marginTop: 13}}>
                 {detailItem.title}
                </Typography>
                <Typography variant="body2" style={{color: "#D7D7D7"}} sx={{ color: 'text.secondary' }}>
                 {detailItem.description}
                </Typography>
            </CardContent>
            <CardActions style={{marginBottom: '0.8rem'}}>
                <Button variant="contained" style={{backgroundColor: '#B31312'}}>Grab Now</Button>
            </CardActions>
        </Card>
    </Grid>
    );
}

const Products = ({ref}) => {
    return (
        <Container sx={{py: 4}} ref={ref}>
            <h1 style={{marginTop: '3rem', color: '#1D546D', textAlign: 'center'}}>Products Range</h1>
            <p style={{lineHeight: 1.6, textAlign: 'center', fontWeight: 'bold', color: '#456882'}}>Deployment makes your application available to users. Build tools optimize the app for production. <br/> Platforms like Netlify and Vercel simplify deployment.</p>
            <Grid container spacing={2} marginTop={'3rem'}>
                {productsData.map((detailsCardItem) => detailsCard(detailsCardItem))}
            </Grid>
            <CardActions sx={{ justifyContent: "center" }}>
                <Button variant="contained" style={{backgroundColor: '#456882', borderWidth: 3, fontWeight: 'bold', marginTop: '6rem'}}>{`View More Products >`}</Button>
            </CardActions>
        </Container>
    );
}

export default Products;