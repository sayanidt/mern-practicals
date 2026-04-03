import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
  InputBase,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Avatar,
  Badge,
  Chip,
  Container,
  Grid,
  Paper,
  Card,
  CardContent,
  CardMedia,
  useTheme,
  useMediaQuery,
  alpha,
  Tooltip,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import SearchIcon from '@mui/icons-material/Search'
import LocalMoviesIcon from '@mui/icons-material/LocalMovies'
import HomeIcon from '@mui/icons-material/Home'
import WhatshotIcon from '@mui/icons-material/Whatshot'
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber'
import EventIcon from '@mui/icons-material/Event'
import LiveTvIcon from '@mui/icons-material/LiveTv'
import FavoriteIcon from '@mui/icons-material/Favorite'
import NotificationsIcon from '@mui/icons-material/Notifications'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'
import StarIcon from '@mui/icons-material/Star'
import CloseIcon from '@mui/icons-material/Close'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import AccessTimeIcon from '@mui/icons-material/AccessTime'

const NAV_ITEMS = [
  { label: 'Home', icon: <HomeIcon /> },
  { label: 'Now Showing', icon: <WhatshotIcon /> },
  { label: 'Coming Soon', icon: <EventIcon /> },
  { label: 'Events', icon: <LiveTvIcon /> },
  { label: 'My Tickets', icon: <ConfirmationNumberIcon /> },
]

const FEATURED_MOVIES = [
  {
    title: 'Cosmic Odyssey',
    genre: 'Sci-Fi · Adventure',
    rating: '8.7',
    duration: '2h 34m',
    badge: 'New Release',
    badgeColor: '#fd79a8',
    bgGradient: 'linear-gradient(135deg, #1a0533 0%, #2d1b69 50%, #11998e 100%)',
    accent: '#a29bfe',
  },
  {
    title: 'Shadow Protocol',
    genre: 'Action · Thriller',
    rating: '7.9',
    duration: '2h 10m',
    badge: 'Trending',
    badgeColor: '#fdcb6e',
    bgGradient: 'linear-gradient(135deg, #1c1c2e 0%, #2c2c54 50%, #b71c1c 100%)',
    accent: '#ff6b6b',
  },
  {
    title: 'Eternal Bloom',
    genre: 'Romance · Drama',
    rating: '8.2',
    duration: '1h 58m',
    badge: 'Award Winner',
    badgeColor: '#55efc4',
    bgGradient: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
    accent: '#74b9ff',
  },
]

const UPCOMING = [
  { title: 'Neon Samurai', genre: 'Action', date: 'Apr 18', rating: null },
  { title: 'The Last Garden', genre: 'Drama', date: 'Apr 25', rating: null },
  { title: 'Starfall Chronicles', genre: 'Sci-Fi', date: 'May 2', rating: null },
  { title: 'Midnight Carnival', genre: 'Horror', date: 'May 9', rating: null },
]

export default function MovieAppBar() {
  const navigate = useNavigate()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const isSmall = useMediaQuery(theme.breakpoints.down('sm'))

  const [drawerOpen, setDrawerOpen] = useState(false)
  const [searchExpanded, setSearchExpanded] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeNav, setActiveNav] = useState('Home')

  const toggleDrawer = () => setDrawerOpen(!drawerOpen)

  return (
    <Box sx={{ minHeight: '100vh', background: '#080810' }}>

      {/* ── APP BAR ── */}
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          background: 'rgba(8,8,16,0.85)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          zIndex: theme.zIndex.drawer + 1,
        }}
      >
        <Toolbar sx={{ gap: { xs: 1, md: 2 }, px: { xs: 2, md: 3 }, minHeight: { xs: 64, md: 72 } }}>

          {/* Hamburger (mobile) */}
          {isMobile && (
            <IconButton
              edge="start"
              onClick={toggleDrawer}
              id="hamburger-menu"
              sx={{
                color: '#f0f0f8',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 2,
                mr: 1,
              }}
            >
              <MenuIcon />
            </IconButton>
          )}

          {/* Logo */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              textDecoration: 'none',
              cursor: 'pointer',
              flexShrink: 0,
            }}
            onClick={() => navigate('/')}
          >
            <Box
              sx={{
                width: 40, height: 40, borderRadius: 2,
                background: 'linear-gradient(135deg, #fd79a8, #e84393)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 16px rgba(253,121,168,0.4)',
              }}
            >
              <LocalMoviesIcon sx={{ color: '#fff', fontSize: 24 }} />
            </Box>
            {!isSmall && (
              <Box>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 800,
                    background: 'linear-gradient(135deg, #fd79a8, #a29bfe)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    lineHeight: 1,
                    letterSpacing: '-0.5px',
                  }}
                >
                  CinePlex
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.6rem', lineHeight: 1 }}>
                  BOOK YOUR EXPERIENCE
                </Typography>
              </Box>
            )}
          </Box>

          {/* Desktop Nav items */}
          {!isMobile && (
            <Box sx={{ display: 'flex', gap: 0.5, ml: 3 }}>
              {NAV_ITEMS.map((item) => (
                <Button
                  key={item.label}
                  id={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => setActiveNav(item.label)}
                  sx={{
                    color: activeNav === item.label ? '#fd79a8' : 'rgba(255,255,255,0.6)',
                    fontWeight: activeNav === item.label ? 700 : 400,
                    fontSize: '0.875rem',
                    textTransform: 'none',
                    px: 2,
                    py: 1,
                    borderRadius: 2,
                    position: 'relative',
                    '&::after': activeNav === item.label ? {
                      content: '""',
                      position: 'absolute',
                      bottom: 4,
                      left: '20%',
                      width: '60%',
                      height: 2,
                      background: '#fd79a8',
                      borderRadius: 1,
                    } : {},
                    '&:hover': {
                      color: '#f0f0f8',
                      background: 'rgba(255,255,255,0.05)',
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          )}

          <Box sx={{ flexGrow: 1 }} />

          {/* Search Bar */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              background: searchExpanded ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.05)',
              border: `1px solid ${searchExpanded ? 'rgba(253,121,168,0.5)' : 'rgba(255,255,255,0.1)'}`,
              borderRadius: 3,
              px: 1.5,
              py: 0.5,
              transition: 'all 0.3s',
              width: searchExpanded ? (isSmall ? 180 : 260) : (isSmall ? 40 : 160),
              overflow: 'hidden',
            }}
          >
            <SearchIcon sx={{ color: 'rgba(255,255,255,0.5)', mr: searchExpanded ? 1 : 0, flexShrink: 0 }} />
            {(!isSmall || searchExpanded) && (
              <InputBase
                id="search-input"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchExpanded(true)}
                onBlur={() => { if (!searchQuery) setSearchExpanded(false) }}
                sx={{ color: '#f0f0f8', fontSize: '0.875rem', flex: 1 }}
              />
            )}
            {isSmall && !searchExpanded && (
              <IconButton
                size="small"
                onClick={() => setSearchExpanded(true)}
                sx={{ color: 'rgba(255,255,255,0.6)', p: 0.2, mx: -1 }}
              >
                <SearchIcon />
              </IconButton>
            )}
          </Box>

          {/* Action Icons */}
          <Box sx={{ display: 'flex', gap: 0.5, ml: 1 }}>
            <Tooltip title="Favorites">
              <IconButton id="favorites-btn" sx={{ color: 'rgba(255,255,255,0.6)', '&:hover': { color: '#fd79a8' } }}>
                <FavoriteIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Notifications">
              <IconButton id="notifications-btn" sx={{ color: 'rgba(255,255,255,0.6)', '&:hover': { color: '#a29bfe' } }}>
                <Badge badgeContent={3} color="error">
                  <NotificationsIcon fontSize="small" />
                </Badge>
              </IconButton>
            </Tooltip>
            <Tooltip title="Profile">
              <Avatar
                id="profile-avatar"
                sx={{
                  width: 36, height: 36,
                  background: 'linear-gradient(135deg, #6c63ff, #4834d4)',
                  cursor: 'pointer',
                  fontSize: '0.875rem',
                  fontWeight: 700,
                  border: '2px solid rgba(108,99,255,0.4)',
                  ml: 0.5,
                }}
              >
                U
              </Avatar>
            </Tooltip>
          </Box>
        </Toolbar>

        {/* Back to exercises button */}
        <Box
          sx={{
            px: 3, pb: 1,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            borderTop: '1px solid rgba(255,255,255,0.04)',
          }}
        >
          <IconButton
            size="small"
            onClick={() => navigate('/')}
            sx={{ color: 'rgba(255,255,255,0.4)', mr: 1 }}
          >
            <ArrowBackIcon fontSize="small" />
          </IconButton>
          <Chip
            label="Exercise 2 – Responsive AppBar Demo"
            size="small"
            sx={{ background: 'rgba(253,121,168,0.1)', color: '#fd79a8', border: '1px solid rgba(253,121,168,0.25)', fontWeight: 600 }}
          />
          {isMobile && (
            <Chip
              label="Mobile View Active"
              size="small"
              icon={<MenuIcon sx={{ fontSize: 14 }} />}
              sx={{ background: 'rgba(108,99,255,0.1)', color: '#a29bfe', border: '1px solid rgba(108,99,255,0.25)', fontWeight: 600 }}
            />
          )}
        </Box>
      </AppBar>

      {/* ── MOBILE DRAWER ── */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={toggleDrawer}
        PaperProps={{
          sx: {
            width: 280,
            background: 'rgba(13,13,24,0.98)',
            backdropFilter: 'blur(30px)',
            borderRight: '1px solid rgba(255,255,255,0.07)',
          },
        }}
      >
        {/* Drawer Header */}
        <Box
          sx={{
            p: 3,
            background: 'linear-gradient(135deg, rgba(253,121,168,0.1) 0%, rgba(108,99,255,0.1) 100%)',
            borderBottom: '1px solid rgba(255,255,255,0.07)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 36, height: 36, borderRadius: 2,
                background: 'linear-gradient(135deg, #fd79a8, #e84393)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <LocalMoviesIcon sx={{ color: '#fff', fontSize: 20 }} />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#f0f0f8' }}>
              CinePlex
            </Typography>
          </Box>
          <IconButton onClick={toggleDrawer} sx={{ color: 'rgba(255,255,255,0.5)' }}>
            <CloseIcon />
          </IconButton>
        </Box>

        {/* User Info in Drawer */}
        <Box
          sx={{
            px: 3, py: 2.5,
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <Avatar sx={{ background: 'linear-gradient(135deg, #6c63ff, #4834d4)', width: 44, height: 44 }}>U</Avatar>
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600, color: '#f0f0f8' }}>User Name</Typography>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.4)' }}>user@email.com</Typography>
          </Box>
        </Box>

        {/* Nav Items */}
        <List sx={{ pt: 1, flex: 1 }}>
          {NAV_ITEMS.map((item) => (
            <ListItem key={item.label} disablePadding>
              <ListItemButton
                id={`drawer-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                selected={activeNav === item.label}
                onClick={() => { setActiveNav(item.label); toggleDrawer() }}
                sx={{
                  mx: 1.5, borderRadius: 2, mb: 0.5,
                  '&.Mui-selected': {
                    background: 'rgba(253,121,168,0.12)',
                    '& .MuiListItemIcon-root': { color: '#fd79a8' },
                    '& .MuiListItemText-primary': { color: '#fd79a8', fontWeight: 700 },
                  },
                  '&:hover': { background: 'rgba(255,255,255,0.05)' },
                }}
              >
                <ListItemIcon sx={{ color: 'rgba(255,255,255,0.5)', minWidth: 40 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.75)' }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.07)', mx: 2 }} />
        <List>
          <ListItem disablePadding>
            <ListItemButton sx={{ mx: 1.5, borderRadius: 2 }}>
              <ListItemIcon sx={{ color: 'rgba(255,255,255,0.5)', minWidth: 40 }}>
                <FavoriteIcon />
              </ListItemIcon>
              <ListItemText primary="Favourites" primaryTypographyProps={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.65)' }} />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton sx={{ mx: 1.5, borderRadius: 2 }}>
              <ListItemIcon sx={{ color: 'rgba(255,255,255,0.5)', minWidth: 40 }}>
                <AccountCircleIcon />
              </ListItemIcon>
              <ListItemText primary="Account Settings" primaryTypographyProps={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.65)' }} />
            </ListItemButton>
          </ListItem>
        </List>
      </Drawer>

      {/* ── PAGE BODY ── */}
      <Box sx={{ pb: 6 }}>

        {/* Hero Banner */}
        <Box
          sx={{
            position: 'relative',
            height: { xs: 300, sm: 420, md: 520 },
            overflow: 'hidden',
            background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
          }}
        >
          {/* Animated background effect */}
          <Box
            sx={{
              position: 'absolute', inset: 0,
              background: `
                radial-gradient(ellipse at 30% 40%, rgba(253,121,168,0.25) 0%, transparent 50%),
                radial-gradient(ellipse at 70% 60%, rgba(108,99,255,0.2) 0%, transparent 50%)
              `,
            }}
          />
          <Container maxWidth="lg" sx={{ height: '100%', position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center' }}>
            <Box sx={{ maxWidth: 600 }}>
              <Chip
                label="🎬 Featured Movie"
                size="small"
                sx={{ mb: 2, background: 'rgba(253,121,168,0.15)', color: '#fd79a8', border: '1px solid rgba(253,121,168,0.3)', fontWeight: 600 }}
              />
              <Typography variant={isSmall ? 'h4' : 'h2'} sx={{ fontWeight: 900, color: '#f0f0f8', mb: 1.5, lineHeight: 1.1 }}>
                Cosmic Odyssey
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3, maxWidth: 440, lineHeight: 1.7 }}>
                An epic journey through the cosmos where humanity faces its greatest challenge yet.
                A breathtaking sci-fi spectacle.
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, mb: 4, flexWrap: 'wrap' }}>
                {['Sci-Fi', 'Adventure', 'IMAX'].map((tag) => (
                  <Chip
                    key={tag}
                    label={tag}
                    size="small"
                    sx={{ background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.7)', border: '1px solid rgba(255,255,255,0.12)' }}
                  />
                ))}
                <Chip
                  icon={<StarIcon sx={{ color: '#fdcb6e !important', fontSize: 14 }} />}
                  label="8.7 / 10"
                  size="small"
                  sx={{ background: 'rgba(253,203,110,0.1)', color: '#fdcb6e', border: '1px solid rgba(253,203,110,0.25)' }}
                />
                <Chip
                  icon={<AccessTimeIcon sx={{ fontSize: 14 }} />}
                  label="2h 34m"
                  size="small"
                  sx={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.5)' }}
                />
              </Box>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  id="book-now-hero-btn"
                  variant="contained"
                  size="large"
                  sx={{
                    background: 'linear-gradient(135deg, #fd79a8, #e84393)',
                    boxShadow: '0 8px 24px rgba(253,121,168,0.4)',
                    fontWeight: 700,
                    '&:hover': { boxShadow: '0 12px 32px rgba(253,121,168,0.55)' },
                  }}
                >
                  Book Tickets
                </Button>
                <Button
                  id="trailer-btn"
                  variant="outlined"
                  size="large"
                  startIcon={<PlayArrowIcon />}
                  sx={{ borderColor: 'rgba(255,255,255,0.2)', color: '#f0f0f8', '&:hover': { borderColor: 'rgba(255,255,255,0.5)', background: 'rgba(255,255,255,0.05)' } }}
                >
                  Watch Trailer
                </Button>
              </Box>
            </Box>
          </Container>
        </Box>

        {/* Now Showing */}
        <Container maxWidth="lg" sx={{ mt: 5 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <WhatshotIcon sx={{ color: '#fd79a8' }} />
              <Typography variant="h5" sx={{ fontWeight: 700, color: '#f0f0f8' }}>
                Now Showing
              </Typography>
            </Box>
            <Button id="view-all-btn" sx={{ color: '#a29bfe', fontWeight: 600, textTransform: 'none' }}>
              View All →
            </Button>
          </Box>

          <Grid container spacing={3}>
            {FEATURED_MOVIES.map((movie, idx) => (
              <Grid item xs={12} sm={6} md={4} key={idx}>
                <Card
                  id={`movie-card-${idx}`}
                  sx={{
                    background: movie.bgGradient,
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 3,
                    overflow: 'hidden',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
                    '&:hover': {
                      transform: 'translateY(-6px)',
                      boxShadow: `0 20px 48px rgba(0,0,0,0.5)`,
                      border: '1px solid rgba(255,255,255,0.15)',
                    },
                  }}
                >
                  {/* Gradient placeholder for poster */}
                  <Box sx={{ height: 200, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <LocalMoviesIcon sx={{ fontSize: 80, color: 'rgba(255,255,255,0.1)' }} />
                    <Chip
                      label={movie.badge}
                      size="small"
                      sx={{
                        position: 'absolute', top: 12, right: 12,
                        background: alpha(movie.badgeColor, 0.2),
                        color: movie.badgeColor,
                        border: `1px solid ${alpha(movie.badgeColor, 0.4)}`,
                        fontWeight: 700, fontSize: '0.7rem',
                      }}
                    />
                  </Box>
                  <CardContent sx={{ p: 2.5 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#f0f0f8', mb: 0.5 }}>
                      {movie.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">{movie.genre}</Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
                      <Chip
                        icon={<StarIcon sx={{ fontSize: 14, color: '#fdcb6e !important' }} />}
                        label={movie.rating}
                        size="small"
                        sx={{ background: 'rgba(253,203,110,0.1)', color: '#fdcb6e', fontWeight: 700 }}
                      />
                      <Button
                        id={`book-btn-${idx}`}
                        size="small"
                        variant="contained"
                        sx={{
                          background: `linear-gradient(135deg, ${movie.accent}, ${movie.accent}99)`,
                          borderRadius: 2, textTransform: 'none', fontWeight: 600, fontSize: '0.75rem',
                        }}
                      >
                        Book Now
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Coming Soon */}
          <Box sx={{ mt: 6, mb: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
            <EventIcon sx={{ color: '#a29bfe' }} />
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#f0f0f8' }}>
              Coming Soon
            </Typography>
          </Box>

          <Grid container spacing={2}>
            {UPCOMING.map((movie, idx) => (
              <Grid item xs={12} sm={6} md={3} key={idx}>
                <Paper
                  id={`upcoming-card-${idx}`}
                  elevation={0}
                  sx={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: 3,
                    p: 2.5,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    cursor: 'pointer',
                    transition: 'all 0.25s',
                    '&:hover': {
                      background: 'rgba(108,99,255,0.08)',
                      borderColor: 'rgba(108,99,255,0.3)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 44, height: 44, borderRadius: 2,
                      background: 'rgba(108,99,255,0.15)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <LocalMoviesIcon sx={{ color: '#a29bfe', fontSize: 22 }} />
                  </Box>
                  <Box sx={{ flex: 1, overflow: 'hidden' }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: '#f0f0f8', noWrap: true }}>
                      {movie.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">{movie.genre}</Typography>
                  </Box>
                  <Chip
                    label={movie.date}
                    size="small"
                    sx={{ background: 'rgba(253,121,168,0.1)', color: '#fd79a8', fontWeight: 600, fontSize: '0.7rem', flexShrink: 0 }}
                  />
                </Paper>
              </Grid>
            ))}
          </Grid>

          {/* Promo Banner */}
          <Paper
            elevation={0}
            sx={{
              mt: 6,
              background: 'linear-gradient(135deg, rgba(108,99,255,0.15) 0%, rgba(253,121,168,0.1) 100%)',
              border: '1px solid rgba(108,99,255,0.2)',
              borderRadius: 4,
              p: { xs: 3, md: 4 },
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 3,
            }}
          >
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700, color: '#f0f0f8', mb: 1 }}>
                🎟️ Get 20% off on Weekend Shows
              </Typography>
              <Typography color="text.secondary">
                Use code <strong style={{ color: '#a29bfe' }}>WEEKEND20</strong> at checkout. Valid till April 30.
              </Typography>
            </Box>
            <Button
              id="promo-claim-btn"
              variant="contained"
              sx={{
                background: 'linear-gradient(135deg, #6c63ff, #4834d4)',
                boxShadow: '0 8px 24px rgba(108,99,255,0.35)',
                fontWeight: 700,
                px: 3,
              }}
            >
              Claim Offer
            </Button>
          </Paper>
        </Container>
      </Box>
    </Box>
  )
}
