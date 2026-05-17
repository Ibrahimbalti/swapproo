import { memo, useCallback } from 'react';
import { Box, Container, Typography, Paper, Alert } from '@mui/material';
import { useFormik } from 'formik';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { CustomButton, CustomTextField } from '../../components/common';
import { loginValidationSchema, loginInitialValues } from '../../utilities/loginConfig';

const LoginPage = memo(() => {
  const navigate = useNavigate();
  const { login, error, isLoading, clearError, isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/dashboard/products" replace />;
  }

  const handleSubmit = useCallback(
    (values) => {
      const success = login(values.email, values.password);
      if (success) {
        navigate('/dashboard/products');
      }
    },
    [login, navigate]
  );

  const formik = useFormik({
    initialValues: loginInitialValues,
    validationSchema: loginValidationSchema,
    onSubmit: handleSubmit,
  });

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F5F5F5',
        py: 4,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: '16px',
            border: '1px solid #E0E0E0',
          }}
        >
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                color: '#0C9733',
                letterSpacing: '1px',
                cursor: 'pointer',
              }}
              onClick={() => navigate('/')}
            >
              SWAPPROO
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Sign in to your account
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: '8px' }} onClose={clearError}>
              {error}
            </Alert>
          )}

          <form onSubmit={formik.handleSubmit}>
            <Box sx={{ mb: 3 }}>
              <CustomTextField
                label="Email Address"
                name="email"
                type="email"
                placeholder="admin@swapproo.com"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.email && Boolean(formik.errors.email)}
                helperText={formik.touched.email && formik.errors.email}
              />
            </Box>

            <Box sx={{ mb: 3 }}>
              <CustomTextField
                label="Password"
                name="password"
                type="password"
                placeholder="password123"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.password && Boolean(formik.errors.password)}
                helperText={formik.touched.password && formik.errors.password}
              />
            </Box>

            <CustomButton
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              disabled={isLoading}
              sx={{ py: 1.5, fontSize: '1rem' }}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </CustomButton>
          </form>

          <Box
            sx={{
              mt: 3,
              p: 2,
              backgroundColor: '#F5F5F5',
              borderRadius: '8px',
              textAlign: 'center',
            }}
          >
            <Typography variant="caption" color="text.secondary">
              Demo Credentials: admin@swapproo.com / password123
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
});

LoginPage.displayName = 'LoginPage';

export default LoginPage;
