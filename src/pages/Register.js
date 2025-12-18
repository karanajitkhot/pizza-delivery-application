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
  Stepper,
  Step,
  StepLabel,
} from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const useStyles = makeStyles((theme) => ({
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #00C9FF 0%, #92FE9D 100%)',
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
      background: 'url(https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f) center/cover',
      opacity: '0.1',
      zIndex: 1,
    },
  },
  paper: {
    padding: theme.spacing(4),
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    maxWidth: 500,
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
    animation: '$bounce 2s infinite',
  },
  '@keyframes bounce': {
    '0%, 100%': {
      transform: 'translateY(0)',
    },
    '50%': {
      transform: 'translateY(-10px)',
    },
  },
  form: {
    width: '100%',
    marginTop: theme.spacing(1),
  },
  submit: {
    margin: theme.spacing(3, 0, 2),
    padding: theme.spacing(1.5),
    background: 'linear-gradient(45deg, #00C9FF 30%, #92FE9D 90%)',
    color: 'white',
    borderRadius: 25,
    fontSize: '1.1rem',
    fontWeight: 'bold',
    textTransform: 'none',
    transition: 'all 0.3s ease',
    '&:hover': {
      background: 'linear-gradient(45deg, #92FE9D 30%, #00C9FF 90%)',
      transform: 'scale(1.02)',
      boxShadow: '0 6px 20px rgba(0, 201, 255, 0.3)',
    },
  },
  title: {
    marginBottom: theme.spacing(1),
    color: '#00C9FF',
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
  stepper: {
    background: 'transparent',
    marginBottom: theme.spacing(3),
    '& .MuiStepIcon-root': {
      color: '#e0e0e0',
      '&.MuiStepIcon-active': {
        color: '#00C9FF',
      },
      '&.MuiStepIcon-completed': {
        color: '#92FE9D',
      },
    },
    '& .MuiStepConnector-line': {
      borderColor: '#e0e0e0',
    },
  },
  textField: {
    marginBottom: theme.spacing(2),
    '& .MuiOutlinedInput-root': {
      borderRadius: 25,
      transition: 'all 0.3s ease',
      '&:hover fieldset': {
        borderColor: '#00C9FF',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#00C9FF',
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
  stepContent: {
    animation: '$fadeIn 0.5s ease-out',
  },
  '@keyframes fadeIn': {
    '0%': {
      opacity: 0,
      transform: 'translateX(20px)',
    },
    '100%': {
      opacity: 1,
      transform: 'translateX(0)',
    },
  },
  navigationButtons: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: theme.spacing(3),
  },
  backButton: {
    borderRadius: 25,
    padding: '10px 30px',
    textTransform: 'none',
    color: '#00C9FF',
    borderColor: '#00C9FF',
    '&:hover': {
      borderColor: '#92FE9D',
      color: '#92FE9D',
    },
  },
  stepLabel: {
    '& .MuiStepLabel-label': {
      color: '#666',
      '&.MuiStepLabel-active': {
        color: '#00C9FF',
        fontWeight: 'bold',
      },
      '&.MuiStepLabel-completed': {
        color: '#92FE9D',
      },
    },
  },
  verificationContainer: {
    textAlign: 'center',
    padding: theme.spacing(2),
    '& .MuiTypography-h6': {
      color: '#00C9FF',
      marginBottom: theme.spacing(2),
    },
  },
  verificationCode: {
    display: 'flex',
    justifyContent: 'center',
    gap: theme.spacing(1),
    marginTop: theme.spacing(2),
  },
  digitInput: {
    width: '50px',
    height: '50px',
    textAlign: 'center',
    fontSize: '1.5rem',
    borderRadius: '10px',
    border: '2px solid #e0e0e0',
    '&:focus': {
      borderColor: '#00C9FF',
      outline: 'none',
    },
  },
}));

const steps = ['Personal Info', 'Contact Details', 'Verification'];

const Register = () => {
  const classes = useStyles();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    address: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (activeStep < steps.length - 1) {
      handleNext();
      return;
    }
    
    setLoading(true);
    try {
      // TODO: Implement registration API call
      toast.success('Registration successful! Please check your email for verification.');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    }
    setLoading(false);
  };

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <>
            <TextField
              variant="outlined"
              required
              fullWidth
              name="firstName"
              label="First Name"
              className={classes.textField}
              value={formData.firstName}
              onChange={handleChange}
            />
            <TextField
              variant="outlined"
              required
              fullWidth
              name="lastName"
              label="Last Name"
              className={classes.textField}
              value={formData.lastName}
              onChange={handleChange}
            />
            <TextField
              variant="outlined"
              required
              fullWidth
              name="password"
              label="Password"
              type="password"
              className={classes.textField}
              value={formData.password}
              onChange={handleChange}
            />
            <TextField
              variant="outlined"
              required
              fullWidth
              name="confirmPassword"
              label="Confirm Password"
              type="password"
              className={classes.textField}
              value={formData.confirmPassword}
              onChange={handleChange}
            />
          </>
        );
      case 1:
        return (
          <>
            <TextField
              variant="outlined"
              required
              fullWidth
              name="email"
              label="Email Address"
              className={classes.textField}
              value={formData.email}
              onChange={handleChange}
            />
            <TextField
              variant="outlined"
              required
              fullWidth
              name="phone"
              label="Phone Number"
              className={classes.textField}
              value={formData.phone}
              onChange={handleChange}
            />
            <TextField
              variant="outlined"
              required
              fullWidth
              name="address"
              label="Delivery Address"
              multiline
              rows={3}
              className={classes.textField}
              value={formData.address}
              onChange={handleChange}
            />
          </>
        );
      case 2:
        return (
          <Box textAlign="center">
            <Typography variant="h6" gutterBottom>
              Please verify your email
            </Typography>
            <Typography variant="body1" color="textSecondary">
              We've sent a verification code to your email address. Please check your inbox and enter the code below.
            </Typography>
            <TextField
              variant="outlined"
              required
              fullWidth
              name="verificationCode"
              label="Verification Code"
              className={classes.textField}
              style={{ marginTop: '1rem' }}
            />
          </Box>
        );
      default:
        return 'Unknown step';
    }
  };

  return (
    <div className={classes.container}>
      <Container component="main" maxWidth="sm">
        <Paper className={classes.paper} elevation={3}>
          <img src="https://img.icons8.com/color/96/000000/pizza.png" alt="Pizza Logo" className={classes.logo} />
          <Typography component="h1" variant="h4" className={classes.title}>
            Create Account 🎉
          </Typography>
          <Typography variant="subtitle1" className={classes.subtitle}>
            Join us and start ordering your favorite pizzas
          </Typography>
          
          <Stepper activeStep={activeStep} className={classes.stepper} alternativeLabel>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel className={classes.stepLabel}>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          <form className={classes.form} onSubmit={handleSubmit}>
            <div className={classes.stepContent}>
              {getStepContent(activeStep)}
            </div>

            <div className={classes.navigationButtons}>
              <Button
                disabled={activeStep === 0}
                onClick={handleBack}
                variant="outlined"
                className={classes.backButton}
              >
                Back
              </Button>
              <Button
                type="submit"
                variant="contained"
                className={classes.submit}
                disabled={loading}
              >
                {loading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : activeStep === steps.length - 1 ? (
                  'Complete Registration'
                ) : (
                  'Next'
                )}
              </Button>
            </div>

            {activeStep === 0 && (
              <Box textAlign="center" mt={2}>
                <Typography variant="body2">
                  Already have an account?{' '}
                  <Link href="/login" style={{ color: '#00C9FF', textDecoration: 'none' }}>
                    Sign In
                  </Link>
                </Typography>
              </Box>
            )}
          </form>
        </Paper>
      </Container>
    </div>
  );
};

export default Register;
