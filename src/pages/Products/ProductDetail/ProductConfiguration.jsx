import { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Grid, Typography, Button } from '@mui/material';
import { Check as CheckMarkIcon } from '@mui/icons-material';

const ProductConfiguration = memo(({
  product,
  selectedStorage,
  selectedNetwork,
  selectedCondition,
  conditionDetails,
  currentPrice,
  onStorageChange,
  onNetworkChange,
  onConditionChange,
}) => {
  const navigate = useNavigate();

  const handleSellDevice = () => {
    navigate('/checkout', {
      state: {
        product,
        selectedStorage,
        selectedNetwork,
        selectedCondition,
        price: currentPrice,
        currency: product.currency,
      },
    });
  };

  return (
    <Box sx={{ py: 4, px: { md: '70px' } }}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={7} sx={{ pr: { md: 3 } }}>
          <Box sx={{ mb: 4 }}>
            <Typography
              sx={{
                fontWeight: 600,
                mb: 2,
                fontSize: '1.25rem',
                lineHeight: 1.75,
                color: '#0A0A0A',
                letterSpacing: 0,
              }}
            >
              Storage
            </Typography>
            <Grid container spacing={1.5}>
              {product.storage.map((storage) => (
                <Grid item xs={6} key={storage}>
                  <Box
                    onClick={() => onStorageChange(storage)}
                    sx={{
                      height: '44px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.5,
                      px: '12px',
                      borderRadius: '10px',
                      border: selectedStorage === storage ? '1px solid #171717' : '1px solid #E0E0E0',
                      backgroundColor: selectedStorage === storage ? '#EFFFB2' : 'transparent',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <Box
                      sx={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        border: selectedStorage === storage ? '1.5px solid #171717' : '1.5px solid #A0A0A0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {selectedStorage === storage && (
                        <Box
                          sx={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            backgroundColor: '#171717',
                          }}
                        />
                      )}
                    </Box>
                    <Typography
                      sx={{
                        fontWeight: 500,
                        fontSize: '0.875rem',
                        lineHeight: 1.43,
                        color: '#0A0A0A',
                        letterSpacing: 0,
                      }}
                    >
                      {storage}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>

          <Box sx={{ mb: 4 }}>
            <Typography
              sx={{
                fontWeight: 600,
                mb: 2,
                fontSize: '1.25rem',
                lineHeight: 1.75,
                color: '#0A0A0A',
                letterSpacing: 0,
              }}
            >
              Network
            </Typography>
            <Grid container spacing={1.5}>
              {product.network.map((network) => (
                <Grid item xs={6} key={network}>
                  <Box
                    onClick={() => onNetworkChange(network)}
                    sx={{
                      height: '44px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.5,
                      px: '12px',
                      borderRadius: '10px',
                      border: selectedNetwork === network ? '1px solid #171717' : '1px solid #E0E0E0',
                      backgroundColor: selectedNetwork === network ? '#EFFFB2' : 'transparent',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <Box
                      sx={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        border: selectedNetwork === network ? '1.5px solid #171717' : '1.5px solid #A0A0A0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {selectedNetwork === network && (
                        <Box
                          sx={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            backgroundColor: '#171717',
                          }}
                        />
                      )}
                    </Box>
                    <Typography
                      sx={{
                        fontWeight: 500,
                        fontSize: '0.875rem',
                        lineHeight: 1.43,
                        color: '#0A0A0A',
                        letterSpacing: 0,
                      }}
                    >
                      {network}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>

          <Box sx={{ mb: 4 }}>
            <Typography
              sx={{
                fontWeight: 600,
                mb: 2,
                fontSize: '1.25rem',
                lineHeight: 1.75,
                color: '#0A0A0A',
                letterSpacing: 0,
              }}
            >
              Condition
            </Typography>
            <Grid container spacing={1.5}>
              {product.condition.map((cond, index) => (
                <Grid
                  item
                  xs={index === product.condition.length - 1 && product.condition.length % 2 !== 0 ? 12 : 6}
                  key={cond.label}
                >
                  <Box
                    onClick={() => onConditionChange(cond.label)}
                    sx={{
                      height: '44px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 1.5,
                      px: '12px',
                      borderRadius: '10px',
                      border: selectedCondition === cond.label ? '1px solid #171717' : '1px solid #E0E0E0',
                      backgroundColor: selectedCondition === cond.label ? '#EFFFB2' : 'transparent',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box
                        sx={{
                          width: '16px',
                          height: '16px',
                          borderRadius: '50%',
                          border: selectedCondition === cond.label ? '1.5px solid #171717' : '1.5px solid #A0A0A0',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        {selectedCondition === cond.label && (
                          <Box
                            sx={{
                              width: '8px',
                              height: '8px',
                              borderRadius: '50%',
                              backgroundColor: '#171717',
                            }}
                          />
                        )}
                      </Box>
                      <Typography
                        sx={{
                          fontWeight: 500,
                          fontSize: '0.875rem',
                          lineHeight: 1.43,
                          color: '#0A0A0A',
                          letterSpacing: 0,
                        }}
                      >
                        {cond.label}
                      </Typography>
                    </Box>
                    <Typography
                      sx={{
                        fontWeight: 500,
                        fontSize: '0.875rem',
                        color: '#0A0A0A',
                      }}
                    >
                      {product.currency}{cond.price}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Grid>

        <Grid item xs={12} md={5} sx={{ pl: { md: 4 }, pt: 4 }}>
          <Box sx={{ borderLeft: { md: '1px solid #E0E0E0' }, pl: { md: 4 }, height: '100%' }}>
            {conditionDetails && (
              <Box sx={{ position: 'sticky', top: 120 }}>
                <Typography sx={{ fontWeight: 700, mb: 2, fontSize: '1.25rem', color: '#0A0A0A' }}>
                  {conditionDetails.title}
                </Typography>

                <Box
                  sx={{
                    border: '1px solid #E0E0E0',
                    borderRadius: '12px',
                    p: 3,
                    mb: 3,
                  }}
                >
                  <Typography sx={{ mb: 2, fontSize: '1rem', lineHeight: 1.5, color: '#0A0A0A', letterSpacing: 0 }}>
                    <Box component="span" sx={{ fontWeight: 600 }}>No Visible scratches or damage</Box>
                    <Box component="span" sx={{ fontWeight: 400 }}>{' - '}{conditionDetails.description.split(' - ')[1]}</Box>
                  </Typography>
                  <Box>
                    {conditionDetails.features.map((feature, index) => (
                      <Box key={index} sx={{ display: 'flex', alignItems: 'flex-start', mb: 1.5 }}>
                        <Box
                          sx={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '50%',
                            backgroundColor: '#EFFFB2',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            mr: 1.5,
                          }}
                        >
                          <CheckMarkIcon sx={{ color: '#0D6F22', fontSize: '16px', fontWeight: '800' }} />
                        </Box>
                        <Typography sx={{ fontSize: '1rem', fontWeight: 600, color: '#404040', lineHeight: 1.5, letterSpacing: 0 }}>
                          {feature}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>

                <Box
                  sx={{
                    backgroundColor: '#F5F5F5',
                    borderRadius: '8px',
                    p: '12px',
                    mb: 3,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  <Typography
                    sx={{ color: '#0C9733', fontWeight: 700, fontSize: '1rem', lineHeight: 1.5, letterSpacing: 0 }}
                  >
                    Offer Price : {product.currency}{currentPrice}
                  </Typography>
                  <Typography sx={{ fontSize: '1rem', fontWeight: 400, color: '#737373', lineHeight: 1.5, letterSpacing: 0 }}>
                    This offer price is valid for 14 days and subject to your device being received as described. Please see our{' '}
                    <Box component="span" sx={{ textDecoration: 'underline', textDecorationStyle: 'solid', cursor: 'pointer', color: '#0A0A0A' }}>
                      terms and conditions
                    </Box>{' '}
                    for more details
                  </Typography>
                </Box>

                <Button
                  variant="contained"
                  fullWidth
                  onClick={handleSellDevice}
                  sx={{
                    backgroundColor: '#222222',
                    color: '#FAFAFA',
                    textTransform: 'none',
                    borderRadius: '12px',
                    height: '48px',
                    fontWeight: 600,
                    fontSize: '0.875rem',
                    lineHeight: 1.43,
                    letterSpacing: 0,
                    gap: '16px',
                    '&:hover': { backgroundColor: '#333333' },
                  }}
                >
                  Sell My Device
                </Button>
              </Box>
            )}
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
});

ProductConfiguration.displayName = 'ProductConfiguration';

export default ProductConfiguration;
