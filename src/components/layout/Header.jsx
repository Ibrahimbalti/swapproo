import { memo, useState, useCallback } from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  InputBase,
  Button,
  IconButton,
  useMediaQuery,
  useTheme,
  Drawer,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import {
  Search as SearchIcon,
  PersonOutline as PersonIcon,
  KeyboardArrowDown as ArrowDownIcon,
  Menu as MenuIcon,
  TrackChanges as TrackIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { categories } from '../../utilities/products';

const Header = memo(() => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = useCallback(() => {
    setMobileOpen((prev) => !prev);
  }, []);

  const handleLogin = useCallback(() => {
    navigate('/login');
  }, [navigate]);

  const handleLogout = useCallback(() => {
    logout();
    navigate('/products/1');
  }, [logout, navigate]);

  return (
    <>
      <AppBar position="sticky" sx={{ backgroundColor: '#0C9733', boxShadow: 'none' }}>
        <Toolbar
          sx={{
            justifyContent: 'space-between',
            px: {md:'70px'},
            minHeight: { xs: 56, md: '56px' },
            gap: 2,
            width: '100%',
            mx: 'auto',
          }}
        >
          <Box
            sx={{ cursor: 'pointer', display: 'flex', alignItems: 'center', flexShrink: 0 }}
            onClick={() => navigate('/products/1')}
          >
            <Typography
              sx={{
                fontFamily: '"GC Epic Pro", "Inter", sans-serif',
                fontWeight: 700,
                fontStyle: 'normal',
                color: '#FFFFFF',
                letterSpacing: '0%',
                fontSize: '1.875rem',
                lineHeight: '2.25rem',
              }}
            >
              SWAPPROO
            </Typography>
          </Box>

          {!isMobile && (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: '#FFFFFF',
                borderRadius: '8px',
                border: '1px solid #E0E0E0',
                py: '6px',
                px: '12px',
                width: '464px',
                height: '40px',
                ml: 2,
                gap: '8px',
              }}
            >
              <SearchIcon sx={{ color: '#999999', fontSize: '1.2rem' }} />
              <InputBase
                placeholder="Search"
                sx={{ flex: 1, fontSize: '0.85rem', '& input': { py: 0 } }}
              />
            </Box>
          )}

          <Box sx={{ flex: 1 }} />

          <Box sx={{ display: 'flex', alignItems: 'center', gap: '48px', flexShrink: 0, height: '24px' }}>
            {!isMobile && (
              <>
                <Button
                  sx={{
                    color: '#FFFFFF',
                    textTransform: 'none',
                    fontSize: '0.875rem',
                    fontWeight: 400,
                    minWidth: 'auto',
                    p: 0,
                  }}
                >
                  For Business
                </Button>
                <Button
                  sx={{
                    color: '#FFFFFF',
                    textTransform: 'none',
                    fontSize: '0.875rem',
                    fontWeight: 400,
                    minWidth: 'auto',
                    p: 0,
                  }}
                >
                  Help
                </Button>
                <Button
                  sx={{
                    color: '#FFFFFF',
                    textTransform: 'none',
                    fontSize: '0.875rem',
                    fontWeight: 400,
                    minWidth: 'auto',
                    p: 0,
                  }}
                  startIcon={<TrackIcon sx={{ fontSize: '1rem' }} />}
                >
                  Track
                </Button>
                <Typography sx={{ color: '#FFFFFF', opacity: 0.6 }}>|</Typography>
                {isAuthenticated ? (
                  <Button
                    sx={{
                      color: '#FFFFFF',
                      textTransform: 'none',
                      fontSize: '0.875rem',
                      fontWeight: 400,
                      minWidth: 'auto',
                      p: 0,
                    }}
                    startIcon={<PersonIcon sx={{ fontSize: '1.2rem' }} />}
                    onClick={handleLogout}
                  >
                    Logout
                  </Button>
                ) : (
                  <Button
                    sx={{
                      color: '#FFFFFF',
                      textTransform: 'none',
                      fontSize: '0.875rem',
                      fontWeight: 400,
                      minWidth: 'auto',
                      p: 0,
                    }}
                    startIcon={<PersonIcon sx={{ fontSize: '1.2rem' }} />}
                    onClick={handleLogin}
                  >
                    Login
                  </Button>
                )}
              </>
            )}
            {isMobile && (
              <IconButton color="inherit" onClick={handleDrawerToggle} size="small">
                <MenuIcon />
              </IconButton>
            )}
          </Box>
        </Toolbar>

        {!isMobile && (
          <Box
            sx={{
              backgroundColor: '#FFFFFF',
              borderBottom: '1px solid #E0E0E0',
              py: 0.5,
            }}
          >
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', px: { md: '70px' }, width: '100%' }}>
              {categories.map((cat, index) => (
                <Button
                  key={cat.id}
                  sx={{
                    color: '#222222',
                    textTransform: 'none',
                    fontSize: '0.8rem',
                    fontWeight: 400,
                    py: 0.5,
                    px: 1.5,
                    ml: index === 0 ? '-12px' : 0,
                    minWidth: 'auto',
                    '&:hover': { backgroundColor: 'transparent', color: '#0C9733' },
                  }}
                  endIcon={cat.hasDropdown ? <ArrowDownIcon sx={{ fontSize: '14px' }} /> : null}
                  onClick={() => navigate('/products/1')}
                >
                  {cat.name}
                </Button>
              ))}
            </Box>
          </Box>
        )}
      </AppBar>

      <Drawer anchor="right" open={mobileOpen} onClose={handleDrawerToggle}>
        <Box sx={{ width: 280, pt: 2 }}>
          <Box sx={{ px: 2, pb: 2 }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: '#F5F5F5',
                borderRadius: '8px',
                px: 2,
                py: 1,
              }}
            >
              <SearchIcon sx={{ color: '#666666', mr: 1 }} />
              <InputBase placeholder="Search" sx={{ flex: 1, fontSize: '0.875rem' }} />
            </Box>
          </Box>
          <List>
            {categories.map((cat) => (
              <ListItem
                button
                key={cat.id}
                onClick={() => {
                  navigate('/products/1');
                  handleDrawerToggle();
                }}
              >
                <ListItemText primary={cat.name} />
              </ListItem>
            ))}
            <ListItem button onClick={() => { navigate('/products/1'); handleDrawerToggle(); }}>
              <ListItemText primary="For Business" />
            </ListItem>
            <ListItem button>
              <ListItemText primary="Help" />
            </ListItem>
            <ListItem button>
              <ListItemText primary="Track" />
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </>
  );
});

Header.displayName = 'Header';

export default Header;
