/* eslint-disable perfectionist/sort-named-imports */
/* eslint-disable react/prop-types */
/* eslint-disable */
import React, { useEffect, useState } from "react";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Unstable_Grid2";
import Typography from "@mui/material/Typography";
import { Box, Paper, Button, TextField, Stack } from "@mui/material";
import { MdAdd, MdRssFeed } from "react-icons/md";

// Shared components from your project
import AppWidgetSummary from "../app-widget-summary";

export default function AppView() {
  const [footerText, setFooterText] = useState("© 2026 Dotfyi Media Ventures");

  // Mock data to match image_06429e.png
  const stats = {
    posts: 0,
    events: 160,
    categories: 15,
    users: 1
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* --- DASHBOARD HEADER --- */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a' }}>
          Dashboard
        </Typography>
        <Typography variant="body2" sx={{ color: '#64748b' }}>
          Overview of your content and statistics
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* --- STAT CARDS --- */}
        <Grid xs={12} sm={6} md={3}>
          <AppWidgetSummary
            title="POSTS"
            total={stats.posts}
            color="secondary" // Matches the purple-ish tone
            icon={<Box sx={{ width: 40, height: 40, bgcolor: '#6366f1', borderRadius: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>📄</Box>}
          />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <AppWidgetSummary
            title="EVENTS"
            total={stats.events}
            color="success"
            icon={<Box sx={{ width: 40, height: 40, bgcolor: '#22c55e', borderRadius: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>📅</Box>}
          />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <AppWidgetSummary
            title="CATEGORIES"
            total={stats.categories}
            color="warning"
            icon={<Box sx={{ width: 40, height: 40, bgcolor: '#f59e0b', borderRadius: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>☰</Box>}
          />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <AppWidgetSummary
            title="USERS"
            total={stats.users}
            color="primary"
            icon={<Box sx={{ width: 40, height: 40, bgcolor: '#8b5cf6', borderRadius: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>👥</Box>}
          />
        </Grid>

        {/* --- QUICK ACTIONS SECTION --- */}
        <Grid xs={12}>
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #f1f5f9', borderRadius: '12px' }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>Quick Actions</Typography>
            <Typography variant="caption" sx={{ color: '#94a3b8', display: 'block', mb: 2 }}>Create new content or manage existing items</Typography>
            
            <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
              <Button variant="contained" startIcon={<MdAdd />} sx={{ bgcolor: '#818cf8', textTransform: 'none', borderRadius: '8px', px: 3 }}>
                Create New Post
              </Button>
              <Button variant="contained" startIcon={<MdAdd />} sx={{ bgcolor: '#4ade80', textTransform: 'none', borderRadius: '8px', px: 3 }}>
                Create New Event
              </Button>
              <Button variant="contained" startIcon={<MdAdd />} sx={{ bgcolor: '#fb923c', textTransform: 'none', borderRadius: '8px', px: 3 }}>
                Create Category
              </Button>
              <Button variant="contained" startIcon={<MdRssFeed />} sx={{ bgcolor: '#0ea5e9', textTransform: 'none', borderRadius: '8px', px: 3 }}>
                Add RSS Feed
              </Button>
            </Stack>
          </Paper>
        </Grid>

        {/* --- FOOTER SETTINGS SECTION --- */}
        <Grid xs={12}>
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #f1f5f9', borderRadius: '12px' }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>Footer Settings</Typography>
            <Typography variant="caption" sx={{ color: '#94a3b8', display: 'block', mb: 2 }}>
              Update the copyright text shown at the bottom of the website footer. Use {"{{year}}"} for automatic current year.
            </Typography>

            <Typography variant="caption" sx={{ fontWeight: 700, mb: 1, display: 'block' }}>Footer Copyright Text</Typography>
            <TextField
              fullWidth
              multiline
              rows={4}
              value={footerText}
              onChange={(e) => setFooterText(e.target.value)}
              sx={{ 
                '& .MuiOutlinedInput-root': { borderRadius: '8px', bgcolor: '#fff' },
                mb: 2
              }}
            />
            
            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button variant="contained" sx={{ bgcolor: '#0ea5e9', textTransform: 'none', px: 4, borderRadius: '8px' }}>
                Save Footer Text
              </Button>
            </Box>
          </Paper>
        </Grid>

      </Grid>
    </Container>
  );
}