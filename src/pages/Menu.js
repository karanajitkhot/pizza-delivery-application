import React, { useState } from 'react';
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Box,
  Chip,
  Paper,
} from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import { useNavigate } from 'react-router-dom';

const useStyles = makeStyles((theme) => ({
  container: {
    paddingTop: theme.spacing(4),
    paddingBottom: theme.spacing(4),
    background: 'linear-gradient(to right, #f6f9fc 0%, #f1f4f8 100%)',
  },
  card: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    transition: 'all 0.3s ease-in-out',
    borderRadius: '15px',
    overflow: 'hidden',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    '&:hover': {
      transform: 'translateY(-10px)',
      boxShadow: '0 12px 30px rgba(0,0,0,0.15)',
    },
  },
  cardMedia: {
    paddingTop: '75%', // 4:3 aspect ratio
    position: 'relative',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    '&::after': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.7) 100%)',
    },
  },
  cardContent: {
    flexGrow: 1,
    padding: theme.spacing(3),
    background: '#ffffff',
  },
  price: {
    position: 'absolute',
    top: theme.spacing(2),
    right: theme.spacing(2),
    background: 'linear-gradient(45deg, #FF512F 30%, #F09819 90%)',
    color: 'white',
    padding: theme.spacing(1, 3),
    borderRadius: '25px',
    fontWeight: 'bold',
    zIndex: 1,
    boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
  },
  categoryChip: {
    margin: theme.spacing(0.5),
    borderRadius: '15px',
    fontWeight: 500,
    '&.MuiChip-colorPrimary': {
      background: 'linear-gradient(45deg, #FF512F 30%, #F09819 90%)',
      color: 'white',
    },
  },
  customizeButton: {
    background: 'linear-gradient(45deg, #FF512F 30%, #F09819 90%)',
    border: 0,
    borderRadius: '25px',
    boxShadow: '0 3px 15px rgba(255, 81, 47, 0.3)',
    color: 'white',
    padding: '12px 30px',
    marginTop: theme.spacing(2),
    fontWeight: 'bold',
    textTransform: 'none',
    fontSize: '1.1rem',
    transition: 'all 0.3s ease',
    '&:hover': {
      background: 'linear-gradient(45deg, #F09819 30%, #FF512F 90%)',
      transform: 'scale(1.05)',
    },
  },
  title: {
    textAlign: 'center',
    marginBottom: theme.spacing(4),
    '& h2': {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      background: 'linear-gradient(45deg, #FF512F 30%, #F09819 90%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    },
  },
  filterContainer: {
    marginBottom: theme.spacing(4),
    padding: theme.spacing(2),
    background: 'white',
    borderRadius: '15px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
  },
  pizzaName: {
    fontWeight: 'bold',
    marginBottom: theme.spacing(1),
    color: '#2d3436',
  },
  description: {
    color: '#636e72',
    marginBottom: theme.spacing(2),
  },
}));

// Sample pizza data with images
const pizzas = [
  {
    id: 1,
    name: 'Margherita Delight',
    description: 'Classic Italian pizza with fresh basil, mozzarella, and tomato sauce',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002',
    categories: ['Classic', 'Vegetarian'],
  },
  {
    id: 2,
    name: 'Pepperoni Paradise',
    description: 'Loaded with spicy pepperoni and melted cheese',
    price: 14.99,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e',
    categories: ['Meat', 'Spicy'],
  },
  {
    id: 3,
    name: 'Veggie Supreme',
    description: 'A medley of fresh vegetables on a crispy base',
    price: 13.99,
    image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212',
    categories: ['Vegetarian', 'Healthy'],
  },
  {
    id: 4,
    name: 'BBQ Chicken Feast',
    description: 'Grilled chicken with BBQ sauce and red onions',
    price: 15.99,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38',
    categories: ['Meat', 'BBQ'],
  },
  {
    id: 5,
    name: 'Mediterranean Dream',
    description: 'Olives, feta cheese, and sun-dried tomatoes',
    price: 14.99,
    image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47',
    categories: ['Vegetarian', 'Gourmet'],
  },
  {
    id: 6,
    name: 'Meat Lovers',
    description: 'Pepperoni, sausage, bacon, and ground beef',
    price: 16.99,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591',
    categories: ['Meat', 'Premium'],
  },
  {
    id: 7,
    name: 'Hawaiian Paradise',
    description: 'Ham, pineapple, and extra mozzarella cheese',
    price: 15.99,
    image: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65',
    categories: ['Sweet & Savory', 'Special'],
  },
  {
    id: 8,
    name: 'Spicy Buffalo Chicken',
    description: 'Spicy buffalo chicken, ranch, and blue cheese',
    price: 16.99,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591',
    categories: ['Spicy', 'Chicken'],
  },
  {
    id: 9,
    name: 'Truffle Mushroom',
    description: 'Wild mushrooms, truffle oil, and fresh herbs',
    price: 18.99,
    image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f',
    categories: ['Gourmet', 'Vegetarian'],
  },
  {
    id: 10,
    name: 'Four Cheese Special',
    description: 'Mozzarella, cheddar, parmesan, and gorgonzola',
    price: 17.99,
    image: 'https://images.unsplash.com/photo-1548369937-47519962c11a',
    categories: ['Vegetarian', 'Premium'],
  },
  {
    id: 11,
    name: 'Vegan Delight',
    description: 'Plant-based cheese, vegetables, and vegan sauce',
    price: 16.99,
    image: 'https://images.unsplash.com/photo-1585238342024-78d387f4a707',
    categories: ['Vegan', 'Healthy'],
  },
  {
    id: 12,
    name: 'Seafood Supreme',
    description: 'Shrimp, calamari, and garlic butter sauce',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38',
    categories: ['Seafood', 'Premium'],
  }
]);

const Menu = () => {
  const classes = useStyles();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const handleCustomize = (pizzaId) => {
    navigate(`/customize-pizza?base=${pizzaId}`);
  };

  const categories = ['All', ...new Set(pizzas.flatMap(pizza => pizza.categories))];

  const filteredPizzas = selectedCategory === 'All'
    ? pizzas
    : pizzas.filter(pizza => pizza.categories.includes(selectedCategory));

  return (
    <Container className={classes.container} maxWidth="lg">
      <div className={classes.title}>
        <Typography variant="h2" component="h2">
          Our Pizza Menu
        </Typography>
        <Typography variant="subtitle1" color="textSecondary" gutterBottom>
          Discover our delicious selection of handcrafted pizzas
        </Typography>
      </div>

      <Paper className={classes.filterContainer}>
        <Box mb={2}>
          <Typography variant="h6" gutterBottom>
            Filter by Category
          </Typography>
        </Box>
        <Box display="flex" justifyContent="center" flexWrap="wrap">
          {categories.map((category) => (
            <Chip
              key={category}
              label={category}
              onClick={() => setSelectedCategory(category)}
              color={selectedCategory === category ? 'primary' : 'default'}
              className={classes.categoryChip}
            />
          ))}
        </Box>
      </Paper>

      <Grid container spacing={4}>
        {filteredPizzas.map((pizza) => (
          <Grid item key={pizza.id} xs={12} sm={6} md={4}>
            <Card className={classes.card}>
              <CardMedia
                className={classes.cardMedia}
                image={pizza.image}
                title={pizza.name}
              >
                <Typography variant="h6" className={classes.price}>
                  ${pizza.price}
                </Typography>
              </CardMedia>
              <CardContent className={classes.cardContent}>
                <Typography gutterBottom variant="h5" component="h2" className={classes.pizzaName}>
                  {pizza.name}
                </Typography>
                <Typography variant="body2" color="textSecondary" component="p" className={classes.description}>
                  {pizza.description}
                </Typography>
                <Box mt={1}>
                  {pizza.categories.map((category) => (
                    <Chip
                      key={category}
                      label={category}
                      size="small"
                      className={classes.categoryChip}
                    />
                  ))}
                </Box>
                <Button
                  fullWidth
                  variant="contained"
                  className={classes.customizeButton}
                  onClick={() => handleCustomize(pizza.id)}
                >
                  Customize & Order
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Menu;
