import React, { useState } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Link,
  Box,
  CircularProgress,
  Divider,
  makeStyles,
} from '@material-ui/core';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const useStyles = makeStyles((theme) => ({
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #FF512F 0%, #F09819 100%)',
    padding: theme.spacing(3),
    position: 'relative',
    overflow: 'hidden',
    '&::before': {
      content: '""',
      position: 'absolute',
      top: '0',
      left: '0',
      right: '0',
      bottom: '0',
      background: 'url(https://images.unsplash.com/photo-1513104890138-7c749659a591) center/cover',
      opacity: '0.1',
      zIndex: 1,
    },
  },
  paper: {
    padding: theme.spacing(4),
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    maxWidth: 400,
    width: '100%',
    margin: '0 auto',
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 20,
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    position: 'relative',
    zIndex: 2,
    animation: '$slideUp 0.5s ease-out',
  },
  '@keyframes slideUp': {
    '0%': {
      transform: 'translateY(50px)',
      opacity: 0,
    },
    '100%': {
      transform: 'translateY(0)',
      opacity: 1,
    },
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: theme.spacing(2),
    animation: '$rotate 20s linear infinite',
  },
  '@keyframes rotate': {
    '100%': {
      transform: 'rotate(360deg)',
    },
  },
  form: {
    width: '100%',
    marginTop: theme.spacing(1),
  },
  submit: {
    margin: theme.spacing(3, 0, 2),
    padding: theme.spacing(1.5),
    background: 'linear-gradient(45deg, #FF512F 30%, #F09819 90%)',
    color: 'white',
    borderRadius: 25,
    fontSize: '1.1rem',
    fontWeight: 'bold',
    textTransform: 'none',
    transition: 'all 0.3s ease',
    '&:hover': {
      background: 'linear-gradient(45deg, #F09819 30%, #FF512F 90%)',
      transform: 'scale(1.02)',
      boxShadow: '0 6px 20px rgba(255, 81, 47, 0.3)',
    },
  },
  title: {
    marginBottom: theme.spacing(3),
    color: '#FF512F',
    fontWeight: 700,
    textAlign: 'center',
    fontSize: '2.5rem',
    textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
  },
  subtitle: {
    color: '#666',
    marginBottom: theme.spacing(3),
    textAlign: 'center',
  },
  textField: {
    marginBottom: theme.spacing(2),
    '& .MuiOutlinedInput-root': {
      borderRadius: 25,
      transition: 'all 0.3s ease',
      '&:hover fieldset': {
        borderColor: '#FF512F',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#FF512F',
      },
    },
    '& .MuiOutlinedInput-input': {
      padding: '16px 20px',
    },
    '& .MuiInputLabel-outlined': {
      transform: 'translate(20px, 16px) scale(1)',
    },
    '& .MuiInputLabel-shrink': {
      transform: 'translate(20px, -6px) scale(0.75)',
    },
  },
  forgotPassword: {
    marginTop: theme.spacing(2),
    textAlign: 'right',
    '& a': {
      color: '#FF512F',
      textDecoration: 'none',
      fontWeight: 500,
      transition: 'all 0.3s ease',
      '&:hover': {
        color: '#F09819',
        textDecoration: 'underline',
      },
    },
  },
  register: {
    marginTop: theme.spacing(2),
    textAlign: 'center',
    '& a': {
      color: '#FF512F',
      textDecoration: 'none',
      fontWeight: 500,
      transition: 'all 0.3s ease',
      '&:hover': {
        color: '#F09819',
        textDecoration: 'underline',
      },
    },
  },
  divider: {
    margin: theme.spacing(3, 0),
    '&::before, &::after': {
      borderColor: 'rgba(0, 0, 0, 0.1)',
    },
  },
  socialButton: {
    width: '100%',
    marginBottom: theme.spacing(2),
    padding: theme.spacing(1.5),
    borderRadius: 25,
    textTransform: 'none',
    fontWeight: 500,
    fontSize: '1rem',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-2px)',
    },
  },
  googleButton: {
    backgroundColor: '#fff',
    color: '#757575',
    border: '1px solid #ddd',
    '&:hover': {
      backgroundColor: '#f1f1f1',
    },
  },
  facebookButton: {
    backgroundColor: '#3b5998',
    color: '#fff',
    '&:hover': {
      backgroundColor: '#344e86',
    },
  },
}));

const Login = () => {
  const classes = useStyles();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // TODO: Implement login API call
      toast.success('Login successful!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    }
    setLoading(false);
  };

  return (
    <div className={classes.container}>
      <Container component="main" maxWidth="xs">
        <Paper className={classes.paper} elevation={3}>
          <img src="https://img.icons8.com/color/96/000000/pizza.png" alt="Pizza Logo" className={classes.logo} />
          <Typography component="h1" variant="h4" className={classes.title}>
            Welcome Back! 🍕
          </Typography>
          <Typography variant="subtitle1" className={classes.subtitle}>
            Sign in to order your favorite pizza
          </Typography>
          <form className={classes.form} onSubmit={handleSubmit}>
            <TextField
              variant="outlined"
              margin="normal"
              required
              fullWidth
              id="email"
              label="Email Address"
              name="email"
              autoComplete="email"
              autoFocus
              className={classes.textField}
              value={formData.email}
              onChange={handleChange}
            />
            <TextField
              variant="outlined"
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type="password"
              id="password"
              autoComplete="current-password"
              className={classes.textField}
              value={formData.password}
              onChange={handleChange}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              className={classes.submit}
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign In'}
            </Button>
            
            <Box className={classes.forgotPassword}>
              <Link href="/forgot-password" variant="body2">
                Forgot password?
              </Link>
            </Box>

            <Box mt={3}>
              <Divider className={classes.divider}>OR</Divider>
            </Box>

            <Button
              fullWidth
              variant="contained"
              className={`${classes.socialButton} ${classes.googleButton}`}
              startIcon={<img src="https://img.icons8.com/color/24/000000/google-logo.png" alt="Google" />}
            >
              Continue with Google
            </Button>

            <Button
              fullWidth
              variant="contained"
              className={`${classes.socialButton} ${classes.facebookButton}`}
              startIcon={<img src="https://img.icons8.com/color/24/000000/facebook-new.png" alt="Facebook" />}
            >
              Continue with Facebook
            </Button>

            <Box className={classes.register}>
              <Typography variant="body2">
                Don't have an account?{' '}
                <Link href="/register">
                  Sign Up Now
                </Link>
              </Typography>
            </Box>
          </form>
        </Paper>
      </Container>
    </div>
  );
};

export default Login;
