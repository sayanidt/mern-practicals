import React from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardActionArea,
  Grid,
  Chip,
} from '@mui/material'
import TrainIcon from '@mui/icons-material/Train'
import LocalMoviesIcon from '@mui/icons-material/LocalMovies'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

export default function Home() {
  const navigate = useNavigate()

  const exercises = [
    {
      number: 'Exercise 1',
      title: 'Train Reservation Form',
      description:
        'A full registration form using Material-UI components — text fields, select dropdowns, checkboxes, date pickers — with built-in form validation.',
      icon: <TrainIcon sx={{ fontSize: 48 }} />,
      path: '/exercise1',
      gradient: 'linear-gradient(135deg, #6c63ff 0%, #4834d4 100%)',
      tags: ['TextField', 'Select', 'Checkbox', 'Validation'],
    },
    {
      number: 'Exercise 2',
      title: 'Movie Ticket AppBar',
      description:
        'A responsive navigation bar using Material-UI\'s AppBar component with logo, menu items, search bar and full mobile responsiveness.',
      icon: <LocalMoviesIcon sx={{ fontSize: 48 }} />,
      path: '/exercise2',
      gradient: 'linear-gradient(135deg, #fd79a8 0%, #e84393 100%)',
      tags: ['AppBar', 'Toolbar', 'Drawer', 'Responsive'],
    },
  ]

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0a0a0f 0%, #13131a 50%, #0d0d18 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 8,
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            'radial-gradient(ellipse at 20% 20%, rgba(108,99,255,0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(253,121,168,0.1) 0%, transparent 50%)',
          pointerEvents: 'none',
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Chip
            label="MSWD Practical 4"
            sx={{
              mb: 3,
              background: 'rgba(108,99,255,0.15)',
              border: '1px solid rgba(108,99,255,0.4)',
              color: '#a29bfe',
              fontWeight: 600,
              fontSize: '0.8rem',
              letterSpacing: 2,
            }}
          />
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              background: 'linear-gradient(135deg, #f0f0f8 0%, #a29bfe 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 2,
            }}
          >
            Material-UI Components
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 500, mx: 'auto' }}>
            Select an exercise below to explore the implementation
          </Typography>
        </Box>

        {/* Exercise Cards */}
        <Grid container spacing={4} justifyContent="center">
          {exercises.map((ex) => (
            <Grid item xs={12} sm={10} md={5} key={ex.number}>
              <Card
                sx={{
                  background: 'rgba(19,19,26,0.8)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 4,
                  backdropFilter: 'blur(20px)',
                  height: '100%',
                  transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    border: '1px solid rgba(108,99,255,0.4)',
                    boxShadow: '0 24px 64px rgba(108,99,255,0.2)',
                  },
                }}
              >
                <CardActionArea onClick={() => navigate(ex.path)} sx={{ height: '100%', borderRadius: 4 }}>
                  <CardContent sx={{ p: 4 }}>
                    <Box
                      sx={{
                        width: 80,
                        height: 80,
                        borderRadius: 3,
                        background: ex.gradient,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 3,
                        color: '#fff',
                        boxShadow: `0 8px 32px rgba(108,99,255,0.3)`,
                      }}
                    >
                      {ex.icon}
                    </Box>
                    <Chip
                      label={ex.number}
                      size="small"
                      sx={{
                        mb: 2,
                        background: 'rgba(108,99,255,0.15)',
                        color: '#a29bfe',
                        fontWeight: 600,
                        fontSize: '0.7rem',
                        letterSpacing: 1,
                      }}
                    />
                    <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, color: '#f0f0f8' }}>
                      {ex.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.7 }}>
                      {ex.description}
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                      {ex.tags.map((tag) => (
                        <Chip
                          key={tag}
                          label={tag}
                          size="small"
                          sx={{
                            background: 'rgba(255,255,255,0.06)',
                            color: 'text.secondary',
                            fontSize: '0.72rem',
                            border: '1px solid rgba(255,255,255,0.1)',
                          }}
                        />
                      ))}
                    </Box>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        color: '#6c63ff',
                        fontWeight: 600,
                      }}
                    >
                      <Typography variant="body2" sx={{ fontWeight: 600, color: 'inherit' }}>
                        Open Exercise
                      </Typography>
                      <ArrowForwardIcon sx={{ fontSize: 18 }} />
                    </Box>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  )
}
