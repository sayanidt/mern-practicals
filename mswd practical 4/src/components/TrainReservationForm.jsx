import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Box,
  Container,
  Typography,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormGroup,
  FormControlLabel,
  Checkbox,
  FormLabel,
  Button,
  Grid,
  Paper,
  Alert,
  Snackbar,
  Divider,
  RadioGroup,
  Radio,
  FormHelperText,
  InputAdornment,
  Chip,
  IconButton,
} from '@mui/material'
import TrainIcon from '@mui/icons-material/Train'
import PersonIcon from '@mui/icons-material/Person'
import EmailIcon from '@mui/icons-material/Email'
import PhoneIcon from '@mui/icons-material/Phone'
import EventIcon from '@mui/icons-material/Event'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  age: '',
  gender: '',
  fromStation: '',
  toStation: '',
  travelDate: '',
  trainClass: '',
  coachPreference: '',
  mealPreference: [],
  specialAssistance: [],
  agreeTerms: false,
}

const initialErrors = {}

const STATIONS = [
  'New Delhi', 'Mumbai Central', 'Kolkata Howrah', 'Chennai Central',
  'Bengaluru City', 'Hyderabad Kacheguda', 'Ahmedabad', 'Pune Junction',
  'Jaipur', 'Lucknow Charbagh',
]
const TRAIN_CLASSES = [
  { value: 'SL', label: 'Sleeper Class (SL)' },
  { value: '3A', label: 'AC 3 Tier (3A)' },
  { value: '2A', label: 'AC 2 Tier (2A)' },
  { value: '1A', label: 'AC First Class (1A)' },
  { value: 'CC', label: 'AC Chair Car (CC)' },
  { value: '2S', label: 'Second Sitting (2S)' },
]
const MEAL_OPTIONS = ['Vegetarian', 'Non-Vegetarian', 'Vegan', 'Jain Food', 'No Meal Preference']
const ASSISTANCE_OPTIONS = ['Wheelchair Assistance', 'Visual Impairment', 'Elderly Care', 'Child Escort']

export default function TrainReservationForm() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [snackOpen, setSnackOpen] = useState(false)

  const validate = () => {
    const newErrors = {}
    if (!form.fullName.trim()) newErrors.fullName = 'Full name is required'
    else if (form.fullName.trim().length < 3) newErrors.fullName = 'Name must be at least 3 characters'

    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Enter a valid email address'

    if (!form.phone.trim()) newErrors.phone = 'Phone number is required'
    else if (!/^[6-9]\d{9}$/.test(form.phone)) newErrors.phone = 'Enter a valid 10-digit Indian mobile number'

    if (!form.age.trim()) newErrors.age = 'Age is required'
    else if (isNaN(form.age) || parseInt(form.age) < 1 || parseInt(form.age) > 120) newErrors.age = 'Enter a valid age (1–120)'

    if (!form.gender) newErrors.gender = 'Please select a gender'
    if (!form.fromStation) newErrors.fromStation = 'Please select departure station'
    if (!form.toStation) newErrors.toStation = 'Please select arrival station'
    else if (form.toStation === form.fromStation) newErrors.toStation = 'Arrival must differ from departure'

    if (!form.travelDate) newErrors.travelDate = 'Travel date is required'
    else if (new Date(form.travelDate) < new Date(new Date().toDateString())) newErrors.travelDate = 'Date must be today or in the future'

    if (!form.trainClass) newErrors.trainClass = 'Please select a train class'
    if (!form.agreeTerms) newErrors.agreeTerms = 'You must agree to the terms and conditions'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    if (type === 'checkbox' && name === 'agreeTerms') {
      setForm((prev) => ({ ...prev, agreeTerms: checked }))
      if (errors.agreeTerms) setErrors((prev) => ({ ...prev, agreeTerms: '' }))
    } else {
      setForm((prev) => ({ ...prev, [name]: value }))
      if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleMultiCheck = (group, value) => {
    setForm((prev) => {
      const current = prev[group]
      return {
        ...prev,
        [group]: current.includes(value)
          ? current.filter((v) => v !== value)
          : [...current, value],
      }
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      setSubmitted(true)
      setSnackOpen(true)
    }
  }

  const handleReset = () => {
    setForm(initialForm)
    setErrors({})
    setSubmitted(false)
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0a0a0f 0%, #0d0d18 100%)',
        py: 4,
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'radial-gradient(ellipse at 15% 10%, rgba(108,99,255,0.12) 0%, transparent 55%)',
          pointerEvents: 'none',
        },
      }}
    >
      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Back button */}
        <IconButton
          onClick={() => navigate('/')}
          sx={{ mb: 2, color: '#a29bfe', border: '1px solid rgba(108,99,255,0.3)', borderRadius: 2 }}
        >
          <ArrowBackIcon />
        </IconButton>

        {/* Header */}
        <Paper
          elevation={0}
          sx={{
            background: 'linear-gradient(135deg, rgba(108,99,255,0.15) 0%, rgba(72,52,212,0.1) 100%)',
            border: '1px solid rgba(108,99,255,0.25)',
            borderRadius: 4,
            p: { xs: 3, md: 4 },
            mb: 3,
            display: 'flex',
            alignItems: 'center',
            gap: 3,
          }}
        >
          <Box
            sx={{
              width: 64, height: 64, borderRadius: 3,
              background: 'linear-gradient(135deg, #6c63ff, #4834d4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(108,99,255,0.4)',
              flexShrink: 0,
            }}
          >
            <TrainIcon sx={{ color: '#fff', fontSize: 36 }} />
          </Box>
          <Box>
            <Chip
              label="Exercise 1"
              size="small"
              sx={{ mb: 1, background: 'rgba(108,99,255,0.2)', color: '#a29bfe', fontWeight: 600 }}
            />
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#f0f0f8', lineHeight: 1.2 }}>
              Train Reservation
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              Fill in your details to complete the train booking registration
            </Typography>
          </Box>
        </Paper>

        {submitted ? (
          /* Success State */
          <Paper
            elevation={0}
            sx={{
              background: 'rgba(19,19,26,0.9)',
              border: '1px solid rgba(108,99,255,0.2)',
              borderRadius: 4,
              p: 6,
              textAlign: 'center',
            }}
          >
            <CheckCircleIcon sx={{ fontSize: 80, color: '#6c63ff', mb: 3 }} />
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#f0f0f8', mb: 2 }}>
              Registration Successful!
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 1 }}>
              Thank you, <strong style={{ color: '#a29bfe' }}>{form.fullName}</strong>! Your train reservation from{' '}
              <strong style={{ color: '#a29bfe' }}>{form.fromStation}</strong> to{' '}
              <strong style={{ color: '#a29bfe' }}>{form.toStation}</strong> has been registered.
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 4 }}>
              Travel Date: <strong style={{ color: '#fd79a8' }}>{form.travelDate}</strong> &nbsp;|&nbsp; Class:{' '}
              <strong style={{ color: '#fd79a8' }}>{form.trainClass}</strong>
            </Typography>
            <Button
              variant="contained"
              onClick={handleReset}
              sx={{
                background: 'linear-gradient(135deg, #6c63ff, #4834d4)',
                px: 4, py: 1.5,
                boxShadow: '0 8px 24px rgba(108,99,255,0.35)',
              }}
            >
              Register Another
            </Button>
          </Paper>
        ) : (
          <Paper
            component="form"
            onSubmit={handleSubmit}
            noValidate
            elevation={0}
            sx={{
              background: 'rgba(19,19,26,0.85)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 4,
              p: { xs: 3, md: 4 },
              backdropFilter: 'blur(20px)',
            }}
          >
            {/* Section 1: Personal Info */}
            <Typography
              variant="overline"
              sx={{ color: '#6c63ff', fontWeight: 700, letterSpacing: 2, display: 'block', mb: 2 }}
            >
              Personal Information
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Full Name"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  error={!!errors.fullName}
                  helperText={errors.fullName}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonIcon sx={{ color: '#6c63ff' }} />
                      </InputAdornment>
                    ),
                  }}
                  placeholder="e.g. Rahul Sharma"
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Age"
                  name="age"
                  type="number"
                  value={form.age}
                  onChange={handleChange}
                  error={!!errors.age}
                  helperText={errors.age}
                  inputProps={{ min: 1, max: 120 }}
                  placeholder="e.g. 28"
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Email Address"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  error={!!errors.email}
                  helperText={errors.email}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailIcon sx={{ color: '#6c63ff' }} />
                      </InputAdornment>
                    ),
                  }}
                  placeholder="e.g. rahul@email.com"
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Phone Number"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  error={!!errors.phone}
                  helperText={errors.phone}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PhoneIcon sx={{ color: '#6c63ff' }} />
                      </InputAdornment>
                    ),
                  }}
                  inputProps={{ maxLength: 10 }}
                  placeholder="10-digit mobile"
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={!!errors.gender}>
                  <FormLabel sx={{ color: 'text.secondary', mb: 1, fontSize: '0.875rem' }}>Gender</FormLabel>
                  <RadioGroup
                    row
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                  >
                    {['Male', 'Female', 'Other'].map((g) => (
                      <FormControlLabel
                        key={g}
                        value={g}
                        control={<Radio sx={{ color: '#6c63ff', '&.Mui-checked': { color: '#6c63ff' } }} />}
                        label={g}
                        sx={{ color: 'text.secondary' }}
                      />
                    ))}
                  </RadioGroup>
                  {errors.gender && <FormHelperText>{errors.gender}</FormHelperText>}
                </FormControl>
              </Grid>
            </Grid>

            <Divider sx={{ my: 4, borderColor: 'rgba(255,255,255,0.08)' }} />

            {/* Section 2: Journey Details */}
            <Typography
              variant="overline"
              sx={{ color: '#6c63ff', fontWeight: 700, letterSpacing: 2, display: 'block', mb: 2 }}
            >
              Journey Details
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={!!errors.fromStation}>
                  <InputLabel>Departure Station</InputLabel>
                  <Select
                    name="fromStation"
                    value={form.fromStation}
                    label="Departure Station"
                    onChange={handleChange}
                  >
                    {STATIONS.map((s) => (
                      <MenuItem key={s} value={s}>{s}</MenuItem>
                    ))}
                  </Select>
                  {errors.fromStation && <FormHelperText>{errors.fromStation}</FormHelperText>}
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={!!errors.toStation}>
                  <InputLabel>Arrival Station</InputLabel>
                  <Select
                    name="toStation"
                    value={form.toStation}
                    label="Arrival Station"
                    onChange={handleChange}
                  >
                    {STATIONS.map((s) => (
                      <MenuItem key={s} value={s}>{s}</MenuItem>
                    ))}
                  </Select>
                  {errors.toStation && <FormHelperText>{errors.toStation}</FormHelperText>}
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Travel Date"
                  name="travelDate"
                  type="date"
                  value={form.travelDate}
                  onChange={handleChange}
                  error={!!errors.travelDate}
                  helperText={errors.travelDate}
                  InputLabelProps={{ shrink: true }}
                  inputProps={{ min: today }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EventIcon sx={{ color: '#6c63ff' }} />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={!!errors.trainClass}>
                  <InputLabel>Train Class</InputLabel>
                  <Select
                    name="trainClass"
                    value={form.trainClass}
                    label="Train Class"
                    onChange={handleChange}
                  >
                    {TRAIN_CLASSES.map((cls) => (
                      <MenuItem key={cls.value} value={cls.value}>{cls.label}</MenuItem>
                    ))}
                  </Select>
                  {errors.trainClass && <FormHelperText>{errors.trainClass}</FormHelperText>}
                </FormControl>
              </Grid>

              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel>Coach Preference (Optional)</InputLabel>
                  <Select
                    name="coachPreference"
                    value={form.coachPreference}
                    label="Coach Preference (Optional)"
                    onChange={handleChange}
                  >
                    <MenuItem value="">No Preference</MenuItem>
                    <MenuItem value="lower">Lower Berth</MenuItem>
                    <MenuItem value="middle">Middle Berth</MenuItem>
                    <MenuItem value="upper">Upper Berth</MenuItem>
                    <MenuItem value="side-lower">Side Lower</MenuItem>
                    <MenuItem value="side-upper">Side Upper</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>

            <Divider sx={{ my: 4, borderColor: 'rgba(255,255,255,0.08)' }} />

            {/* Section 3: Preferences */}
            <Typography
              variant="overline"
              sx={{ color: '#6c63ff', fontWeight: 700, letterSpacing: 2, display: 'block', mb: 2 }}
            >
              Meal & Special Preferences
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <FormControl component="fieldset">
                  <FormLabel component="legend" sx={{ color: 'text.secondary', mb: 1 }}>
                    Meal Preference
                  </FormLabel>
                  <FormGroup>
                    {MEAL_OPTIONS.map((opt) => (
                      <FormControlLabel
                        key={opt}
                        control={
                          <Checkbox
                            checked={form.mealPreference.includes(opt)}
                            onChange={() => handleMultiCheck('mealPreference', opt)}
                            sx={{ color: '#6c63ff', '&.Mui-checked': { color: '#6c63ff' } }}
                          />
                        }
                        label={opt}
                        sx={{ color: 'text.secondary' }}
                      />
                    ))}
                  </FormGroup>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl component="fieldset">
                  <FormLabel component="legend" sx={{ color: 'text.secondary', mb: 1 }}>
                    Special Assistance
                  </FormLabel>
                  <FormGroup>
                    {ASSISTANCE_OPTIONS.map((opt) => (
                      <FormControlLabel
                        key={opt}
                        control={
                          <Checkbox
                            checked={form.specialAssistance.includes(opt)}
                            onChange={() => handleMultiCheck('specialAssistance', opt)}
                            sx={{ color: '#6c63ff', '&.Mui-checked': { color: '#6c63ff' } }}
                          />
                        }
                        label={opt}
                        sx={{ color: 'text.secondary' }}
                      />
                    ))}
                  </FormGroup>
                </FormControl>
              </Grid>
            </Grid>

            <Divider sx={{ my: 4, borderColor: 'rgba(255,255,255,0.08)' }} />

            {/* Terms & Submit */}
            <FormControl error={!!errors.agreeTerms} sx={{ mb: 3, display: 'block' }}>
              <FormControlLabel
                control={
                  <Checkbox
                    name="agreeTerms"
                    checked={form.agreeTerms}
                    onChange={handleChange}
                    sx={{ color: '#6c63ff', '&.Mui-checked': { color: '#6c63ff' } }}
                  />
                }
                label={
                  <Typography variant="body2" color="text.secondary">
                    I agree to the{' '}
                    <span style={{ color: '#a29bfe', textDecoration: 'underline', cursor: 'pointer' }}>
                      Terms and Conditions
                    </span>{' '}
                    and{' '}
                    <span style={{ color: '#a29bfe', textDecoration: 'underline', cursor: 'pointer' }}>
                      Privacy Policy
                    </span>{' '}
                    of Indian Railways
                  </Typography>
                }
              />
              {errors.agreeTerms && <FormHelperText sx={{ ml: 0 }}>{errors.agreeTerms}</FormHelperText>}
            </FormControl>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Button
                type="submit"
                variant="contained"
                size="large"
                sx={{
                  background: 'linear-gradient(135deg, #6c63ff 0%, #4834d4 100%)',
                  boxShadow: '0 8px 24px rgba(108,99,255,0.4)',
                  flex: 1,
                  minWidth: 200,
                  py: 1.5,
                  '&:hover': {
                    boxShadow: '0 12px 32px rgba(108,99,255,0.55)',
                  },
                }}
              >
                Register & Book Ticket
              </Button>
              <Button
                type="button"
                variant="outlined"
                size="large"
                onClick={handleReset}
                sx={{
                  borderColor: 'rgba(255,255,255,0.15)',
                  color: 'text.secondary',
                  py: 1.5,
                  '&:hover': {
                    borderColor: 'rgba(108,99,255,0.5)',
                    color: '#a29bfe',
                    background: 'rgba(108,99,255,0.05)',
                  },
                }}
              >
                Reset
              </Button>
            </Box>
          </Paper>
        )}
      </Container>

      <Snackbar
        open={snackOpen}
        autoHideDuration={4000}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={() => setSnackOpen(false)}
          sx={{ background: 'linear-gradient(135deg, #6c63ff, #4834d4)' }}
        >
          Registration submitted successfully! 🎉
        </Alert>
      </Snackbar>
    </Box>
  )
}
