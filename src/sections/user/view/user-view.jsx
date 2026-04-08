/* eslint-disable */
import { useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import TextField from '@mui/material/TextField';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import FormControlLabel from '@mui/material/FormControlLabel';

// ----------------------------------------------------------------------

export default function CreateUserPage() {
  const [formData, setFormData] = useState({
    phoneNumber: '',
    role: 'USER',
    description: '',
    isVerified: false,
    isActive: true,
  });

  const handleChange = (event) => {
    const { name, value, checked, type } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  return (
    // maxWidth={false} allows the container to expand to 100% width
    // disableGutters removes the default padding if you want it edge-to-edge
    <Container maxWidth={false} sx={{ px: 3 }}>
      {/* 1. Breadcrumbs / Navigation */}
      <Box sx={{ mb: 3 }}>
        <Breadcrumbs 
          separator="›" 
          aria-label="breadcrumb" 
          sx={{ '& .MuiBreadcrumbs-ol': { color: '#10b981' } }}
        >
          <Link underline="hover" color="inherit" href="/dashboard/users" sx={{ fontSize: 14 }}>
            ← Back to Users
          </Link>
        </Breadcrumbs>
        <Typography variant="h4" sx={{ fontWeight: 700, mt: 1, color: '#1f2937' }}>
          Create New User
        </Typography>
      </Box>

      {/* 2. Main Form Card */}
      <Card
        sx={{
          p: 4,
          width: '100%', // Ensures the card takes up all horizontal space
          borderRadius: 2,
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          border: '1px solid #e5e7eb',
          backgroundColor: '#fff',
        }}
      >
        <Stack spacing={3}>
          
          {/* Phone Number Input */}
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600, mb: 1, color: '#374151' }}>
              Phone Number *
            </Typography>
            <TextField
              fullWidth
              name="phoneNumber"
              placeholder="Enter phone number"
              value={formData.phoneNumber}
              onChange={handleChange}
              size="small"
            />
          </Box>

          {/* Role Selection */}
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600, mb: 1, color: '#374151' }}>
              Role
            </Typography>
            <TextField
              fullWidth
              select
              name="role"
              value={formData.role}
              onChange={handleChange}
              SelectProps={{ native: true }}
              size="small"
            >
              <option value="USER">User</option>
              <option value="ADMIN">Admin</option>
              <option value="MODERATOR">Moderator</option>
            </TextField>
          </Box>

          {/* Bio/Description Input */}
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600, mb: 1, color: '#374151' }}>
              User Description
            </Typography>
            <TextField
              fullWidth
              multiline
              rows={4}
              name="description"
              placeholder="Enter user bio, expertise, etc."
              value={formData.description}
              onChange={handleChange}
            />
          </Box>

          {/* Profile Photo UI */}
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600, mb: 1, color: '#374151' }}>
              Profile Photo
            </Typography>
            <Stack direction="row" spacing={2} alignItems="center">
              <Button
                variant="contained"
                component="label"
                sx={{
                  bgcolor: '#10b981',
                  whiteSpace: 'nowrap',
                  textTransform: 'none',
                  '&:hover': { bgcolor: '#059669' },
                }}
              >
                Choose image (uploads immediately)
                <input type="file" hidden />
              </Button>
              <Typography variant="body2" sx={{ color: '#6b7280', whiteSpace: 'nowrap' }}>
                Or enter image URL
              </Typography>
              <TextField 
                placeholder="https://example.com/photo.jpg" 
                size="small" 
                sx={{ flexGrow: 1 }} 
              />
            </Stack>
          </Box>

          {/* Toggles */}
          <Stack spacing={0.5}>
            <FormControlLabel
              control={
                <Checkbox 
                  name="isVerified" 
                  checked={formData.isVerified} 
                  onChange={handleChange} 
                  sx={{ color: '#10b981', '&.Mui-checked': { color: '#10b981' } }}
                />
              }
              label={<Typography variant="body2">Set as verified user</Typography>}
            />
            <FormControlLabel
              control={
                <Checkbox 
                  name="isActive" 
                  checked={formData.isActive} 
                  onChange={handleChange} 
                  sx={{ color: '#8b5cf6', '&.Mui-checked': { color: '#8b5cf6' } }}
                />
              }
              label={<Typography variant="body2">Active</Typography>}
            />
          </Stack>

          {/* 3. Action Buttons */}
          <Stack direction="row" spacing={2} sx={{ pt: 2 }}>
            <Button
              variant="contained"
              sx={{
                bgcolor: '#10b981',
                px: 4,
                fontWeight: 600,
                textTransform: 'none',
                '&:hover': { bgcolor: '#059669' },
              }}
            >
              Create User
            </Button>
            <Button
              variant="contained"
              sx={{
                bgcolor: '#e5e7eb',
                color: '#374151',
                px: 4,
                fontWeight: 600,
                textTransform: 'none',
                boxShadow: 'none',
                '&:hover': { bgcolor: '#d1d5db' },
              }}
            >
              Cancel
            </Button>
          </Stack>
        </Stack>
      </Card>
    </Container>
  );
}