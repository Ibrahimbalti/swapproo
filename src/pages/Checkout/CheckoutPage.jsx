import { memo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import {
  Box,
  Grid,
  Typography,
  TextField,
  Button,
  Radio,
  RadioGroup,
  InputAdornment,
  IconButton,
} from '@mui/material';
import {
  Search as SearchIcon,
  LocalShipping as ShippingIcon,
  AccountBalance as BankIcon,
} from '@mui/icons-material';
import { NotFoundMessage } from '../../components/common';
import {
  checkoutValidationSchema,
  checkoutInitialValues,
  checkoutBenefits,
  textFieldStyles,
  postageOptionStyles,
} from '../../utilities/checkoutConfig';
import { phoneImage, paypalIcon } from '../../assets';

const CheckoutPage = memo(() => {
  const location = useLocation();
  const navigate = useNavigate();
  const { product, selectedStorage, selectedNetwork, selectedCondition, price, currency } =
    location.state || {};

  const formik = useFormik({
    initialValues: checkoutInitialValues,
    validationSchema: checkoutValidationSchema,
    onSubmit: (values) => {
      console.log('Trade-in submitted:', values);
    },
  });

  if (!product) {
    return (
      <NotFoundMessage
        title="No product selected"
        buttonText="Back to Products"
        navigateTo="/products"
      />
    );
  }

  const getFieldProps = (name, placeholder) => ({
    fullWidth: true,
    placeholder,
    size: 'small',
    name,
    value: formik.values[name],
    onChange: formik.handleChange,
    onBlur: formik.handleBlur,
    error: formik.touched[name] && Boolean(formik.errors[name]),
    helperText: formik.touched[name] && formik.errors[name],
    sx: textFieldStyles,
  });

  return (
    <Box>
      <Box sx={{ px: { xs: 2, md: '70px' }, py: 4 }}>
        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={4}>
            <Grid item xs={12} md={7}>
              <Typography
                sx={{ fontWeight: 700, fontSize: '1.125rem', mb: 2, color: '#0A0A0A' }}
              >
                Personal Information
              </Typography>

              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12} sm={6}>
                  <TextField {...getFieldProps('firstName', 'First Name*')} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField {...getFieldProps('lastName', 'Last Name*')} />
                </Grid>
                <Grid item xs={12}>
                  <TextField {...getFieldProps('email', 'Email*')} />
                </Grid>
                <Grid item xs={12}>
                  <TextField {...getFieldProps('phoneNumber', 'Phone Number*')} />
                </Grid>
              </Grid>

              <Typography
                sx={{ fontWeight: 700, fontSize: '1.125rem', mb: 2, color: '#0A0A0A' }}
              >
                Address
              </Typography>

              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12}>
                  <TextField
                    {...getFieldProps('postcode', 'Postcode or Address*')}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton size="small" aria-label="Search address">
                            <SearchIcon sx={{ fontSize: 20 }} />
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField {...getFieldProps('city', 'City*')} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField {...getFieldProps('country', 'Country*')} />
                </Grid>
              </Grid>

              <Typography
                sx={{ fontWeight: 700, fontSize: '1.125rem', mb: 2, color: '#0A0A0A' }}
              >
                Postage
              </Typography>

              <RadioGroup
                name="postageMethod"
                value={formik.values.postageMethod}
                onChange={formik.handleChange}
                sx={{ mb: 3 }}
              >
                <Grid container spacing={1.5}>
                  <Grid item xs={12} sm={6}>
                    <Box
                      onClick={() => formik.setFieldValue('postageMethod', 'dpd')}
                      sx={{
                        ...postageOptionStyles,
                        border:
                          formik.values.postageMethod === 'dpd'
                            ? '1px solid #171717'
                            : '1px solid #E0E0E0',
                        backgroundColor:
                          formik.values.postageMethod === 'dpd' ? '#EFFFB2' : 'transparent',
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <ShippingIcon sx={{ fontSize: 18, color: '#555' }} />
                        <Typography sx={{ fontSize: '0.8rem', fontWeight: 500 }}>
                          DPD (upto £1,000 Insured)
                        </Typography>
                      </Box>
                      <Radio
                        value="dpd"
                        size="small"
                        sx={{ p: 0, color: '#A0A0A0', '&.Mui-checked': { color: '#171717' } }}
                      />
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Box
                      onClick={() => formik.setFieldValue('postageMethod', 'royalmail')}
                      sx={{
                        ...postageOptionStyles,
                        border:
                          formik.values.postageMethod === 'royalmail'
                            ? '1px solid #171717'
                            : '1px solid #E0E0E0',
                        backgroundColor:
                          formik.values.postageMethod === 'royalmail' ? '#EFFFB2' : 'transparent',
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <ShippingIcon sx={{ fontSize: 18, color: '#555' }} />
                        <Typography sx={{ fontSize: '0.8rem', fontWeight: 500 }}>
                          Royal Mail (upto £100 insured)
                        </Typography>
                      </Box>
                      <Radio
                        value="royalmail"
                        size="small"
                        sx={{ p: 0, color: '#A0A0A0', '&.Mui-checked': { color: '#171717' } }}
                      />
                    </Box>
                  </Grid>
                </Grid>
              </RadioGroup>

              <Typography
                sx={{ fontWeight: 700, fontSize: '1.125rem', mb: 2, color: '#0A0A0A' }}
              >
                Payment
              </Typography>

              <RadioGroup
                name="paymentMethod"
                value={formik.values.paymentMethod}
                onChange={(e) => {
                  formik.handleChange(e);
                  if (e.target.value === 'bank') {
                    formik.setFieldValue('paypalEmail', '');
                  } else {
                    formik.setFieldValue('accountTitle', '');
                    formik.setFieldValue('accountNumber', '');
                    formik.setFieldValue('sortCode', '');
                  }
                }}
                sx={{ mb: 3 }}
              >
                <Box
                  onClick={() => {
                    formik.setFieldValue('paymentMethod', 'bank');
                    formik.setFieldValue('paypalEmail', '');
                  }}
                  sx={{
                    border:
                      formik.values.paymentMethod === 'bank'
                        ? '1px solid #171717'
                        : '1px solid #E0E0E0',
                    borderRadius: '10px',
                    mb: 1.5,
                    overflow: 'hidden',
                    cursor: 'pointer',
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      px: 2,
                      py: 1.5,
                      backgroundColor:
                        formik.values.paymentMethod === 'bank' ? '#EFFFB2' : 'transparent',
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <BankIcon sx={{ fontSize: 18, color: '#555' }} />
                      <Typography sx={{ fontSize: '0.875rem', fontWeight: 600 }}>
                        Bank Transfer
                      </Typography>
                    </Box>
                    <Radio
                      value="bank"
                      size="small"
                      sx={{ p: 0, color: '#A0A0A0', '&.Mui-checked': { color: '#171717' } }}
                    />
                  </Box>

                  {formik.values.paymentMethod === 'bank' && (
                    <Box sx={{ px: 2, pb: 2, pt: 1.5, backgroundColor: '#fff' }} onClick={(e) => e.stopPropagation()}>
                      <TextField
                        {...getFieldProps('accountTitle', 'Account Title*')}
                        sx={{ ...textFieldStyles, mb: 1.5 }}
                      />
                      <TextField
                        {...getFieldProps('accountNumber', 'Account Number*')}
                        sx={{ ...textFieldStyles, mb: 1.5 }}
                      />
                      <TextField {...getFieldProps('sortCode', 'Sort Code*')} />
                    </Box>
                  )}
                </Box>

                <Box
                  onClick={() => {
                    formik.setFieldValue('paymentMethod', 'paypal');
                    formik.setFieldValue('accountTitle', '');
                    formik.setFieldValue('accountNumber', '');
                    formik.setFieldValue('sortCode', '');
                  }}
                  sx={{
                    border:
                      formik.values.paymentMethod === 'paypal'
                        ? '1px solid #171717'
                        : '1px solid #E0E0E0',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      px: 2,
                      py: 1.5,
                      backgroundColor:
                        formik.values.paymentMethod === 'paypal' ? '#EFFFB2' : 'transparent',
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <img src={paypalIcon} alt="PayPal" width="20" height="20" />
                      <Typography sx={{ fontSize: '0.875rem', fontWeight: 600 }}>
                        PayPal
                      </Typography>
                    </Box>
                    <Radio
                      value="paypal"
                      size="small"
                      sx={{ p: 0, color: '#A0A0A0', '&.Mui-checked': { color: '#171717' } }}
                    />
                  </Box>

                  {formik.values.paymentMethod === 'paypal' && (
                    <Box sx={{ px: 2, pb: 2, pt: 1.5, backgroundColor: '#fff' }} onClick={(e) => e.stopPropagation()}>
                      <TextField {...getFieldProps('paypalEmail', 'PayPal Email*')} />
                    </Box>
                  )}
                </Box>
              </RadioGroup>

              <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={{
                  backgroundColor: '#222222',
                  color: '#FAFAFA',
                  textTransform: 'none',
                  borderRadius: '12px',
                  height: '48px',
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  mt: 1,
                  '&:hover': { backgroundColor: '#333333' },
                }}
              >
                Place Trade-in
              </Button>
            </Grid>

            <Grid item xs={12} md={5}>
              <Box sx={{ position: 'sticky', top: 65, backgroundColor: '#FFFFFF', borderRadius: 0, p: 0 }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    pb: 3,
                    borderBottom: '1px solid #E0E0E0',
                  }}
                >
                  <Box
                    sx={{
                      width: 70,
                      height: 70,
                      backgroundColor: '#F0F0F0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: '8px',
                      flexShrink: 0,
                    }}
                  >
                    <Box
                      component="img"
                      src={phoneImage}
                      alt={product.name}
                      sx={{ width: 50, height: 50, objectFit: 'contain' }}
                    />
                  </Box>
                  <Box>
                    <Typography sx={{ fontWeight: 700, fontSize: '1.1rem', color: '#0A0A0A' }}>
                      {product.name}
                    </Typography>
                    <Typography sx={{ fontSize: '0.85rem', color: '#666', mb: 0.5 }}>
                      {selectedStorage} | {selectedNetwork} | {selectedCondition}
                    </Typography>
                    <Typography sx={{ fontWeight: 700, fontSize: '1.5rem', color: '#0C9733' }}>
                      {currency}{price}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 3 }}>
                  {checkoutBenefits.map((benefit, index) => (
                    <Box
                      key={index}
                      sx={{
                        border: '1px solid #E0E0E0',
                        borderRadius: '10px',
                        p: 2,
                        pl: 2.5,
                        borderLeft: '3px solid #E0E0E0',
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                        <Box sx={{ color: '#333', display: 'flex', alignItems: 'center' }}>
                          {benefit.icon}
                        </Box>
                        <Typography sx={{ fontWeight: 700, fontSize: '0.95rem', color: '#0A0A0A' }}>
                          {benefit.title}
                        </Typography>
                      </Box>
                      <Typography sx={{ fontSize: '0.82rem', color: '#666', lineHeight: 1.6, pl: 3.5 }}>
                        {benefit.description}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Grid>
          </Grid>
        </form>
      </Box>
    </Box>
  );
});

CheckoutPage.displayName = 'CheckoutPage';

export default CheckoutPage;
