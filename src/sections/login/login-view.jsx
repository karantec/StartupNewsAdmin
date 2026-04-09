import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';
// eslint-disable-next-line perfectionist/sort-imports
import Alert from '@mui/material/Alert';

import { setToken, getToken } from 'src/utils/auth';
// eslint-disable-next-line perfectionist/sort-imports
import Iconify from 'src/components/iconify';
// eslint-disable-next-line perfectionist/sort-imports
import { adminLogin } from 'src/services/authService';

export default function LoginView() {
  const navigate = useNavigate();

  // redirect if already logged in
  useEffect(() => {
    if (getToken()) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [navigate]);

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState(""); 
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await adminLogin(email, password);
      if (!data?.token) {
    setError("Login failed: No token received");
    return;
}
      setToken(data.token);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        height: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        // Matching the purple-blue gradient from the image
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #b83b5e 100%)',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
      }}
    >
      <Card
        sx={{
          p: 5,
          width: 1,
          maxWidth: 450,
          borderRadius: 3,
          boxShadow: '0px 20px 40px rgba(0,0,0,0.2)',
          textAlign: 'center',
        }}
      >
        {/* Logo Container */}
        <Box
          sx={{
            backgroundColor: '#f4f6f8',
            py: 2,
            px: 4,
            borderRadius: 2,
            mb: 3,
            display: 'inline-block',
          }}
        >
           <img src="/assets/logo.png" alt="Startup News" style={{ height: 40 }} />
        </Box>

        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Admin Portal
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 4 }}>
          Sign in to access the admin dashboard
        </Typography>

        <form onSubmit={handleSubmit}>
          <Stack spacing={2.5}>
            <Typography variant="subtitle2" align="left" sx={{ mb: -1.5, ml: 0.5 }}>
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
                    <Iconify icon="eva:email-outline" sx={{ color: 'text.disabled' }} />
                  </InputAdornment>
                ),
              }}
            />

            <Typography variant="subtitle2" align="left" sx={{ mb: -1.5, ml: 0.5 }}>
                Password
            </Typography>
            <TextField
              fullWidth
              placeholder="Enter your password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Iconify icon="eva:lock-outline" sx={{ color: 'text.disabled' }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                      <Iconify icon={showPassword ? "eva:eye-fill" : "eva:eye-off-fill"} />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Stack>

          {error && (
            <Alert sx={{ mt: 2 }} severity="error">
              {error}
            </Alert>
          )}

          <LoadingButton
            fullWidth
            size="large"
            type="submit"
            variant="contained"
            loading={loading}
            sx={{
              mt: 4,
              py: 1.5,
              fontSize: '1rem',
              fontWeight: 600,
              background: 'linear-gradient(90deg, #6a5af9 0%, #8d61e2 100%)',
              color: 'white',
              '&:hover': {
                background: 'linear-gradient(90deg, #5949d6 0%, #7c51c9 100%)',
              },
            }}
            endIcon={<Iconify icon="eva:arrow-forward-fill" />}
          >
            Sign In
          </LoadingButton>
        </form>

        <Typography variant="caption" sx={{ mt: 5, display: 'block', color: 'text.disabled' }}>
          © 2026 StartupNews.fyi. All rights reserved.
        </Typography>
      </Card>
    </Box>
  );
}