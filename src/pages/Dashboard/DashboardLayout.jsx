import { memo, useState, useCallback } from 'react';
import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Badge,
  InputBase,
  IconButton,
  Avatar,
  Drawer,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  BarChartOutlined as DashboardIcon,
  PersonOutlineOutlined as ProductsIcon,
  ShowChartOutlined as ProgressIcon,
  EditOutlined as AssignmentsIcon,
  AccessTimeOutlined as ScheduleIcon,
  FolderOpenOutlined as ResourcesIcon,
  DescriptionOutlined as ReportsIcon,
  EmojiEventsOutlined as CertificatesIcon,
  Search as SearchIcon,
  NotificationsNoneOutlined as NotificationIcon,
  LogoutOutlined as LogoutIcon,
  Menu as MenuIcon,
} from '@mui/icons-material';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const sidebarItems = [
  { label: 'Dashboard', icon: DashboardIcon, path: '/dashboard' },
  { label: 'Products', icon: ProductsIcon, path: '/dashboard/products' },
  { label: 'Progress', icon: ProgressIcon, path: '/dashboard/progress' },
  { label: 'Assignments', icon: AssignmentsIcon, path: '/dashboard/assignments', badge: 3 },
  { label: 'Schedule', icon: ScheduleIcon, path: '/dashboard/schedule' },
  { label: 'Resources', icon: ResourcesIcon, path: '/dashboard/resources' },
  { label: 'Reports', icon: ReportsIcon, path: '/dashboard/reports' },
  { label: 'Certificates', icon: CertificatesIcon, path: '/dashboard/certificates' },
];

const DashboardLayout = memo(() => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = useCallback(() => {
    setMobileOpen((prev) => !prev);
  }, []);

  const isActive = useCallback((path) => {
    if (path === '/dashboard') {
      return location.pathname === '/dashboard';
    }
    return location.pathname.startsWith(path);
  }, [location.pathname]);

  const handleNavClick = useCallback((path) => {
    navigate(path);
    if (isMobile) setMobileOpen(false);
  }, [navigate, isMobile]);

  const sidebarContent = (
    <>
      <Box sx={{ px: 2.5, pt: 3, pb: 1.5 }}>
        <Typography
          sx={{
            fontWeight: 800,
            color: '#0C9733',
            fontSize: '1.6rem',
            letterSpacing: '0.5px',
            cursor: 'pointer',
          }}
          onClick={() => handleNavClick('/dashboard')}
        >
          SWAPPROO
        </Typography>
      </Box>

      <List sx={{ px: 1.5, flex: 1, pt: 1 }}>
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          return (
            <ListItemButton
              key={item.label}
              onClick={() => handleNavClick(item.path)}
              sx={{
                borderRadius: '8px',
                mb: 0.5,
                py: 1,
                px: 1.5,
                backgroundColor: active ? '#E8F5A1' : 'transparent',
                '&:hover': {
                  backgroundColor: active ? '#E8F5A1' : '#F5F5F5',
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 32 }}>
                <Icon sx={{ fontSize: '1.2rem', color: '#222222' }} />
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontSize: '0.88rem',
                  fontWeight: active ? 600 : 400,
                  color: '#222222',
                }}
              />
              {item.badge && (
                <Badge
                  badgeContent={item.badge}
                  sx={{
                    '& .MuiBadge-badge': {
                      backgroundColor: '#E0E0E0',
                      color: '#333333',
                      fontSize: '0.65rem',
                      minWidth: '18px',
                      height: '18px',
                    },
                  }}
                />
              )}
            </ListItemButton>
          );
        })}
      </List>

      <Box sx={{ px: 1.5, pb: 2.5 }}>
        <ListItemButton
          onClick={() => { logout(); navigate('/login'); }}
          sx={{
            borderRadius: '8px',
            py: 1,
            px: 1.5,
            '&:hover': { backgroundColor: '#F5F5F5' },
          }}
        >
          <ListItemIcon sx={{ minWidth: 32 }}>
            <LogoutIcon sx={{ fontSize: '1.2rem', color: '#D32F2F' }} />
          </ListItemIcon>
          <ListItemText
            primary="Logout"
            primaryTypographyProps={{
              fontSize: '0.88rem',
              fontWeight: 400,
              color: '#D32F2F',
            }}
          />
        </ListItemButton>
      </Box>
    </>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#FFFFFF' }}>
      {!isMobile && (
        <Box
          sx={{
            width: '280px',
            minWidth: '280px',
            borderRight: '1px solid #E0E0E0',
            display: 'flex',
            flexDirection: 'column',
            flexShrink: 0,
            height: '100vh',
            position: 'sticky',
            top: 0,
            gap: '10px',
          }}
        >
          {sidebarContent}
        </Box>
      )}

      {isMobile && (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            '& .MuiDrawer-paper': {
              width: '280px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
            },
          }}
        >
          {sidebarContent}
        </Drawer>
      )}

      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: { xs: 2, md: 3 },
            py: 1.5,
            borderBottom: '1px solid #E0E0E0',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {isMobile && (
              <IconButton size="small" onClick={handleDrawerToggle} sx={{ mr: 1 }}>
                <MenuIcon sx={{ fontSize: '1.3rem', color: '#333333' }} />
              </IconButton>
            )}
            <SearchIcon sx={{ color: '#999999', fontSize: '1.1rem' }} />
            <InputBase
              placeholder="Type to search..."
              sx={{ fontSize: '0.85rem', color: '#999999' }}
            />
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton size="small">
              <NotificationIcon sx={{ fontSize: '1.3rem', color: '#333333' }} />
            </IconButton>
            <Avatar
              sx={{
                width: 32,
                height: 32,
                backgroundColor: '#E0E0E0',
                fontSize: '0.8rem',
                color: '#333333',
                border: '1px solid #BDBDBD',
              }}
            >
              {user?.name?.charAt(0) || 'A'}
            </Avatar>
          </Box>
        </Box>

        <Box sx={{ flex: 1, p: { xs: 2, md: 3 }, overflow: 'auto' }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
});

DashboardLayout.displayName = 'DashboardLayout';

export default DashboardLayout;
