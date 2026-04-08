// src/sections/login/login-view.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';

import Iconify from 'src/components/iconify';

// import { alpha, useTheme } from '@mui/material/styles';
// import { bgGradient } from 'src/theme/css';
// import { setToken, getToken } from 'src/utils/auth';
// import { adminLogin } from 'src/services/authService';

const ADMIN_EMAIL = 'admin@startupnews.fyi';
const ADMIN_PASSWORD = 'Admin@1234';

export default function LoginView() {
  // const theme = useTheme();
  const navigate = useNavigate();

  // Redirect if already logged in
  // useEffect(() => {
  //   if (getToken()) {
  //     navigate('/admin/dashboard', { replace: true });
  //   }
  // }, [navigate]);

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
        setError('Invalid email or password');
        return;
      }

      navigate('/admin/dashboard', { replace: true });

      // --- Restore API login later ---
      // const data = await adminLogin(email, password);
      // if (!data?.token || data?.user?.role !== 'ADMIN') {
      //   setError('Unauthorized access');
      //   return;
      // }
      // setToken(data.token);
      // navigate('/', { replace: true });
    } catch (err) {
      setError('Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      style={{
        background: 'linear-gradient(135deg, #4b3fa0 0%, #7b4fb5 40%, #c066c0 100%)',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Card
        sx={{
          p: 0,
          width: '100%',
          maxWidth: 440,
          borderRadius: 3,
          overflow: 'hidden',
          boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
        }}
      >
        {/* Logo Banner */}
        <Box
          sx={{
            backgroundColor: '#f0f0f5',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            py: 2.5,
            px: 3,
          }}
        >
          <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
            <Box
              sx={{
                backgroundColor: '#e63946',
                color: '#fff',
                fontWeight: 800,
                fontSize: '1rem',
                px: 1,
                py: 0.3,
                borderRadius: 0.5,
                letterSpacing: '-0.5px',
                fontFamily: 'sans-serif',
              }}
            >
              StartupNews
            </Box>
            <Typography sx={{ fontSize: '0.75rem', color: '#555', fontStyle: 'italic', fontFamily: 'serif' }}>
              .fyi
            </Typography>
          </Box>
        </Box>

        {/* Form Area */}
        <Box sx={{ px: 4, pt: 4, pb: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, textAlign: 'center', color: '#111', mb: 0.5 }}>
            Admin Portal
          </Typography>
          <Typography variant="body2" sx={{ textAlign: 'center', color: '#888', mb: 3.5 }}>
            Sign in to access the admin dashboard
          </Typography>

          <form onSubmit={handleSubmit}>
            <Stack spacing={2.5}>
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 600, color: '#333', display: 'block', mb: 0.8 }}>
                  Email Address
                </Typography>
                <TextField
                  fullWidth
                  placeholder="admin@startupnews.fyi"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Iconify icon="eva:email-outline" sx={{ color: '#aaa', width: 20, height: 20 }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      backgroundColor: '#fafafa',
                      '& fieldset': { borderColor: '#e0e0e0' },
                      '&:hover fieldset': { borderColor: '#bbb' },
                      '&.Mui-focused fieldset': { borderColor: '#5c4db1' },
                    },
                    '& input': { fontSize: '0.9rem', color: '#333' },
                  }}
                />
              </Box>

              <Box>
                <Typography variant="caption" sx={{ fontWeight: 600, color: '#333', display: 'block', mb: 0.8 }}>
                  Password
                </Typography>
                <TextField
                  fullWidth
                  placeholder="Enter your password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Iconify icon="eva:lock-outline" sx={{ color: '#aaa', width: 20, height: 20 }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" size="small">
                          <Iconify
                            icon={showPassword ? 'eva:eye-fill' : 'eva:eye-off-fill'}
                            sx={{ color: '#aaa', width: 20, height: 20 }}
                          />
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      backgroundColor: '#fafafa',
                      '& fieldset': { borderColor: '#e0e0e0' },
                      '&:hover fieldset': { borderColor: '#bbb' },
                      '&.Mui-focused fieldset': { borderColor: '#5c4db1' },
                    },
                    '& input': { fontSize: '0.9rem', color: '#333' },
                  }}
                />
              </Box>
            </Stack>

            {error && (
              <Alert severity="error" sx={{ mt: 2, borderRadius: 2 }}>
                {error}
              </Alert>
            )}

            <LoadingButton
              fullWidth
              size="large"
              type="submit"
              variant="contained"
              loading={loading}
              endIcon={!loading && <Iconify icon="eva:arrow-forward-fill" />}
              sx={{
                mt: 3,
                borderRadius: 2,
                backgroundColor: '#3d3399',
                fontSize: '0.95rem',
                fontWeight: 600,
                letterSpacing: 0.5,
                py: 1.5,
                boxShadow: '0 4px 14px rgba(61,51,153,0.4)',
                '&:hover': {
                  backgroundColor: '#2e2580',
                  boxShadow: '0 6px 20px rgba(61,51,153,0.5)',
                },
              }}
            >
              Sign In
            </LoadingButton>
          </form>

          <Typography variant="caption" sx={{ display: 'block', textAlign: 'center', color: '#bbb', mt: 4 }}>
            © 2026 StartupNews.fyi. All rights reserved.
          </Typography>
        </Box>
      </Card>
    </Box>
  );
}