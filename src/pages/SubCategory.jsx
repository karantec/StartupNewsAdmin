/* eslint-disable react/prop-types */
/* eslint-disable perfectionist/sort-named-imports */
/* eslint-disable */

import React, { useState, useEffect } from "react";
import ReactQuill from 'react-quill'; 
import 'react-quill/dist/quill.snow.css'; 
import { Field, Formik, Form } from "formik";
import { MdEdit, MdDelete, MdClear } from "react-icons/md";

import {
  Box,
  Button,
  CircularProgress,
  IconButton,
  Paper,
  Snackbar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  Pagination,
  MenuItem,
  Select,
  FormControl,
  Alert,
  Grid,
  Divider
} from "@mui/material";

export default function SubCategory() {
  const [subcategories, setSubcategories] = useState([]);
  const [editingSub, setEditingSub] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
  const [uploading, setUploading] = useState(false);

  // Mock Categories (Since we aren't fetching from API)
  const categories = [
    { _id: "1", name: "Technology" },
    { _id: "2", name: "Business" },
    { _id: "3", name: "Lifestyle" },
  ];

  // Load data from LocalStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem("local_subcategories");
    if (savedData) {
      setSubcategories(JSON.parse(savedData));
    }
  }, []);

  // Save to LocalStorage whenever state changes
  useEffect(() => {
    localStorage.setItem("local_subcategories", JSON.stringify(subcategories));
  }, [subcategories]);

  // Quill Toolbar Config
  const quillModules = {
    toolbar: [
      [{ 'header': [1, 2, 3, 4, false] }],
      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      ['link', 'image', 'video'],
      ['clean']
    ],
  };

  // Simulated Image Upload
  const handleImageUpload = (event, setFieldValue) => {
    const file = event.target.files[0];
    if (!file) return;

    setUploading(true);
    // Simulate a network delay
    setTimeout(() => {
      const mockUrl = `https://picsum.photos/seed/${Math.random()}/300/200`;
      setFieldValue("image", mockUrl);
      setUploading(false);
      setSnackbar({ open: true, message: "Mock upload successful!", severity: "success" });
    }, 1000);
  };

  const handleSubmit = (values, { resetForm }) => {
    if (editingSub) {
      // Update local state
      const updated = subcategories.map(s => 
        s.id === editingSub.id ? { ...values, id: editingSub.id } : s
      );
      setSubcategories(updated);
      setSnackbar({ open: true, message: "Entry updated locally", severity: "success" });
    } else {
      // Add to local state with a unique ID
      const newEntry = { ...values, id: Date.now() };
      setSubcategories([...subcategories, newEntry]);
      setSnackbar({ open: true, message: "Entry added locally", severity: "success" });
    }
    resetForm();
    setEditingSub(null);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this local item?")) return;
    setSubcategories(subcategories.filter(sub => sub.id !== id));
    setSnackbar({ open: true, message: "Item removed", severity: "info" });
  };

  const greenButtonStyle = {
    bgcolor: '#10b981',
    color: 'white',
    textTransform: 'none',
    fontWeight: 600,
    '&:hover': { bgcolor: '#059669' },
  };

  return (
    <Box sx={{ p: 4, bgcolor: '#f9fafb', minHeight: '100vh' }}>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold', color: '#111827' }}>
        {editingSub ? "Edit Entry" : "Create New Subcategory (No-API Mode)"}
      </Typography>

      <Paper sx={{ p: 4, mb: 4, borderRadius: 2, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <Formik
          initialValues={{
            name: editingSub?.name || "",
            slug: editingSub?.slug || "",
            category: editingSub?.category || "",
            excerpt: editingSub?.excerpt || "",
            description: editingSub?.description || "",
            image: editingSub?.image || "",
            status: editingSub?.status || "Upcoming"
          }}
          enableReinitialize
          onSubmit={handleSubmit}
        >
          {({ setFieldValue, values }) => (
            <Form>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>Title *</Typography>
                  <Field as={TextField} name="name" fullWidth size="small" placeholder="Enter subcategory name" />
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>Slug *</Typography>
                  <Field as={TextField} name="slug" fullWidth size="small" placeholder="url-friendly-slug" />
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>Category *</Typography>
                  <FormControl fullWidth size="small">
                    <Select name="category" value={values.category} onChange={(e) => setFieldValue("category", e.target.value)} displayEmpty>
                      <MenuItem value="" disabled>Select category</MenuItem>
                      {categories.map(cat => <MenuItem key={cat._id} value={cat._id}>{cat.name}</MenuItem>)}
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>Description</Typography>
                  <Box sx={{ 
                    mb: 2, 
                    '.ql-toolbar': { borderRadius: '4px 4px 0 0', bgcolor: '#f3f4f6' },
                    '.ql-container': { borderRadius: '0 0 4px 4px', minHeight: '180px' } 
                  }}>
                    <ReactQuill 
                      theme="snow"
                      value={values.description}
                      onChange={(val) => setFieldValue("description", val)}
                      modules={quillModules}
                      placeholder="Event description (formatting supported)..."
                    />
                  </Box>
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>Event Image</Typography>
                  <Box sx={{ display: 'flex', gap: 2, mb: 1 }}>
                    <Button variant="contained" component="label" sx={greenButtonStyle} disabled={uploading}>
                      {uploading ? "Uploading..." : "Simulate Upload"}
                      <input type="file" hidden onChange={(e) => handleImageUpload(e, setFieldValue)} />
                    </Button>
                  </Box>
                  <Field as={TextField} name="image" fullWidth size="small" placeholder="Image URL will appear here" />
                </Grid>

                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                    <Button type="submit" variant="contained" sx={greenButtonStyle}>
                      {editingSub ? "Update Item" : "Save Item"}
                    </Button>
                    <Button variant="outlined" color="inherit" onClick={() => setEditingSub(null)}>
                      Cancel
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </Form>
          )}
        </Formik>
      </Paper>

      {/* Local Table */}
      <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
        <Table>
          <TableHead sx={{ bgcolor: '#f9fafb' }}>
            <TableRow>
              <TableCell><b>Name</b></TableCell>
              <TableCell><b>Category</b></TableCell>
              <TableCell><b>Preview</b></TableCell>
              <TableCell align="right"><b>Actions</b></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {subcategories.length === 0 ? (
              <TableRow><TableCell colSpan={4} align="center">No data found in LocalStorage</TableCell></TableRow>
            ) : (
              subcategories.map((sub) => (
                <TableRow key={sub.id} hover>
                  <TableCell>{sub.name}</TableCell>
                  <TableCell>{categories.find(c => c._id === sub.category)?.name || "N/A"}</TableCell>
                  <TableCell>
                    {sub.image && <img src={sub.image} alt="" style={{ width: 40, height: 40, borderRadius: 4 }} />}
                  </TableCell>
                  <TableCell align="right">
                    <IconButton color="primary" onClick={() => setEditingSub(sub)}><MdEdit /></IconButton>
                    <IconButton color="error" onClick={() => handleDelete(sub.id)}><MdDelete /></IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={2000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
}