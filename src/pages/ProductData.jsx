/* eslint-disable react/prop-types */
/* eslint-disable */
import React, { useState } from "react";
import { Field, Formik, Form } from "formik";
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import {
  Box, Button, Paper, TextField, Typography, MenuItem, Select,
  FormControl, Grid, AppBar, Toolbar, Checkbox, FormControlLabel, Breadcrumbs, Link
} from "@mui/material";

import { MdLogout } from "react-icons/md";

export default function StartupNewsAdminFull() {
  const labelStyle = { 
    mb: 0.5, 
    fontSize: '0.85rem', 
    fontWeight: 500, 
    color: '#374151' 
  };

  const textFieldStyle = {
    '& .MuiOutlinedInput-root': {
      borderRadius: '6px',
      backgroundColor: '#fff',
      '& fieldset': { borderColor: '#e5e7eb' },
    },
    '& .MuiInputBase-input': { py: 1.2 }
  };

  return (
    <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh', width: '100%' }}>
      
      {/* --- HEADER (Matching image_05ca42.png) --- */}
      <AppBar 
        position="sticky" 
        elevation={0} 
        sx={{ 
          bgcolor: 'white', 
          color: 'black', 
          borderBottom: '1px solid #e5e7eb',
        }}
      >
        
      </AppBar>

      {/* --- MAIN CONTENT AREA --- */}
      <Box sx={{ px: { xs: 2, md: 6 }, py: 4 }}>
        
        {/* Breadcrumbs (Matching image_0570de.png) */}
        <Box sx={{ mb: 1 }}>
           <Link href="#" underline="hover" sx={{ color: '#3b82f6', fontSize: '0.75rem', display: 'flex', alignItems: 'center' }}>
             ‹ Back to Posts
           </Link>
        </Box>

        <Typography variant="h4" sx={{ mb: 4, fontWeight: 800, color: '#0f172a', fontSize: '1.75rem' }}>
          Create New Post
        </Typography>

        {/* Form Container */}
        <Paper 
          elevation={0}
          sx={{ 
            p: { xs: 3, md: 5 }, 
            borderRadius: '12px', 
            border: '1px solid #e2e8f0', 
            bgcolor: 'white'
          }}
        >
          <Formik
            initialValues={{ 
              title: "", 
              slug: "", 
              category: "", 
              author: "", 
              excerpt: "", 
              meta: "", 
              content: "", 
              format: "Standard", 
              status: "Draft", 
              featured: false 
            }}
            onSubmit={(values) => console.log(values)}
          >
            {({ setFieldValue, values }) => (
              <Form>
                <Grid container spacing={4}>
                  
                  {/* Title */}
                  <Grid item xs={12}>
                    <Typography sx={labelStyle}>Title *</Typography>
                    <Field as={TextField} name="title" fullWidth size="small" variant="outlined" sx={textFieldStyle} />
                  </Grid>

                  {/* Slug */}
                  <Grid item xs={12}>
                    <Typography sx={labelStyle}>Slug *</Typography>
                    <Field as={TextField} name="slug" fullWidth size="small" variant="outlined" sx={textFieldStyle} />
                  </Grid>

                  {/* Category & Author */}
                  <Grid item xs={12} md={6}>
                    <Typography sx={labelStyle}>Category *</Typography>
                    <FormControl fullWidth size="small">
                      <Select name="category" displayEmpty value={values.category} sx={{ borderRadius: '6px' }}>
                        <MenuItem value="">Select a category</MenuItem>
                        <MenuItem value="tech">Technology</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <Typography sx={labelStyle}>Author *</Typography>
                    <FormControl fullWidth size="small">
                      <Select name="author" displayEmpty value={values.author} sx={{ borderRadius: '6px' }}>
                        <MenuItem value="">Select an author</MenuItem>
                        <MenuItem value="admin">Admin User</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Excerpt */}
                  <Grid item xs={12}>
                    <Typography sx={labelStyle}>Excerpt *</Typography>
                    <Field as={TextField} name="excerpt" multiline rows={3} fullWidth sx={textFieldStyle} />
                  </Grid>

                  {/* Meta Description */}
                  <Grid item xs={12}>
                    <Typography sx={labelStyle}>Meta Description (SEO)</Typography>
                    <Field as={TextField} name="meta" multiline rows={2} fullWidth placeholder="Recommended: 140-160 characters" sx={textFieldStyle} />
                    <Typography sx={{ mt: 0.5, fontSize: '0.65rem', color: '#94a3b8' }}>0/160 characters</Typography>
                  </Grid>

                  {/* Content Editor (Matching image_0568a4.png) */}
                  <Grid item xs={12}>
                    <Typography sx={labelStyle}>Content *</Typography>
                    <Box sx={{ 
                      '.ql-container': { minHeight: '350px', borderBottomLeftRadius: '6px', borderBottomRightRadius: '6px' }, 
                      '.ql-toolbar': { borderTopLeftRadius: '6px', borderTopRightRadius: '6px', bgcolor: '#f8fafc' } 
                    }}>
                      <ReactQuill theme="snow" value={values.content} onChange={(v) => setFieldValue("content", v)} />
                    </Box>
                  </Grid>

                  {/* Featured Image (Matching image_05e8fc.png) */}
                  <Grid item xs={12}>
                    <Typography sx={labelStyle}>Featured Image</Typography>
                    <Box sx={{ display: 'flex', gap: 2 }}>
                      <Button variant="contained" sx={{ bgcolor: '#2563eb', textTransform: 'none', borderRadius: '6px', px: 3, fontSize: '0.8rem', whiteSpace: 'nowrap' }}>
                        Choose Image (uploads immediately)
                      </Button>
                      <TextField placeholder="Or enter Image URL" fullWidth size="small" variant="outlined" sx={textFieldStyle} />
                    </Box>
                    <Typography sx={{ mt: 0.5, fontSize: '0.65rem', color: '#94a3b8' }}>Select an image to upload it immediately. The URL will appear above.</Typography>
                  </Grid>

                  {/* Format & Status Row */}
                  <Grid item xs={12} md={6}>
                    <Typography sx={labelStyle}>Format</Typography>
                    <FormControl fullWidth size="small">
                      <Select name="format" value={values.format} sx={{ borderRadius: '6px' }}>
                        <MenuItem value="Standard">Standard</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <Typography sx={labelStyle}>Status</Typography>
                    <FormControl fullWidth size="small">
                      <Select name="status" value={values.status} sx={{ borderRadius: '6px' }}>
                        <MenuItem value="Draft">Draft</MenuItem>
                        <MenuItem value="Published">Published</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item xs={12}>
                    <FormControlLabel 
                      control={<Checkbox checked={values.featured} size="small" sx={{ color: '#cbd5e1' }} />} 
                      label={<Typography sx={{ fontSize: '0.85rem', fontWeight: 500, color: '#475569' }}>Featured Post</Typography>} 
                    />
                  </Grid>

                  {/* Final Action Buttons */}
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', gap: 2, pt: 2, borderTop: '1px solid #f1f5f9' }}>
                      <Button type="submit" variant="contained" sx={{ bgcolor: '#4f46e5', textTransform: 'none', px: 4, py: 1.2, borderRadius: '6px', fontWeight: 700 }}>
                        Create Post
                      </Button>
                      <Button variant="contained" sx={{ bgcolor: '#e2e8f0', color: '#475569', textTransform: 'none', px: 4, borderRadius: '6px', fontWeight: 700, '&:hover': { bgcolor: '#cbd5e1' } }}>
                        Cancel
                      </Button>
                    </Box>
                  </Grid>

                </Grid>
              </Form>
            )}
          </Formik>
        </Paper>
      </Box>
    </Box>
  );
}