/* eslint-disable */
import axios from "axios";
import { Field, Formik, Form } from "formik";
import React, { useState, useEffect } from "react";
import { MdCloudUpload } from "react-icons/md";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Paper,
  TextField,
  Typography,
  Divider,
  Breadcrumbs,
  Link,
  Snackbar,
  FormControlLabel,
  Checkbox,
  Grid
} from "@mui/material";

/** * ==========================================
 * API SERVICE LAYER IMPORT
 * ==========================================
 * getBanner    -> GET /api/banners/:id (or fetch for editing)
 * createBanner -> POST /api/banners
 */
import {
  getBanner,
  createBanner,
} from "src/services/BannerService";

const CLOUDINARY_UPLOAD_PRESET = "marketdata";
const CLOUDINARY_CLOUD_NAME = "dk4ha77nw";

export default function BannerManager() {
  const [editingBanner, setEditingBanner] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  /**
   * [API READ] - Load banner data if editing
   */
  const fetchBannerData = async () => {
    // Logic to fetch a specific banner if an ID exists in URL/State
    // For now, initializing empty for "Create New Banner"
  };

  /**
   * [EXTERNAL API UPLOAD] - CLOUDINARY
   * Hits the Cloudinary API to host the image.
   */
  const uploadImageToCloudinary = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

    const response = await axios.post(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
      formData
    );
    return response.data.secure_url;
  };

  /**
   * [IMAGE HANDLER] 
   */
  const handleImageUpload = async (event, setFieldValue) => {
    const file = event.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const imageUrl = await uploadImageToCloudinary(file);
      setFieldValue("image", imageUrl); // Sync API response with Formik
      setSnackbar({ open: true, message: "Image uploaded!", severity: "success" });
    } catch (error) {
      setSnackbar({ open: true, message: "Upload failed", severity: "error" });
    } finally {
      setUploading(false);
    }
  };

  /**
   * [API CREATE / UPDATE] - SUBMIT
   */
  const handleSubmit = async (values, { resetForm }) => {
    try {
      // API CALL: Sends the banner object to your backend
      await createBanner(values);
      setSnackbar({ open: true, message: "Banner created successfully", severity: "success" });
      resetForm();
    } catch (error) {
      setSnackbar({ open: true, message: "API Error: Failed to save banner", severity: "error" });
    }
  };

  return (
    <Box sx={{ p: 3, width: "100%" }}>
      
      <Breadcrumbs sx={{ mb: 1, fontSize: "12px" }}>
        <Link underline="hover" color="inherit" href="#">Admin</Link>
        <Typography color="text.primary" sx={{ fontSize: "12px" }}>Banners</Typography>
      </Breadcrumbs>
      
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        {editingBanner ? "Edit Banner" : "Create New Banner"}
      </Typography>

      <Paper sx={{ p: 4, borderRadius: 1, boxShadow: "none", border: "1px solid #e0e0e0" }}>
        <Formik
          initialValues={{
            title: "",
            description: "",
            image: "",
            linkUrl: "https://example.com",
            linkText: "Learn More",
            displayOrder: 0,
            isActive: true,
            startDate: "",
            endDate: "",
          }}
          onSubmit={handleSubmit}
        >
          {({ setFieldValue, values, handleChange }) => (
            <Form>
              <Grid container spacing={3}>
                
                {/* Title */}
                <Grid item xs={12}>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>Title *</Typography>
                  <Field as={TextField} name="title" fullWidth size="small" />
                </Grid>

                {/* Description */}
                <Grid item xs={12}>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>Description</Typography>
                  <Field as={TextField} name="description" fullWidth multiline rows={3} size="small" />
                </Grid>

                {/* Image Upload Area */}
                <Grid item xs={12}>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>Image URL *</Typography>
                  <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                    <Button
                      variant="contained"
                      component="label"
                      disabled={uploading}
                      sx={{ bgcolor: "#6366f1", "&:hover": { bgcolor: "#4f46e5" }, textTransform: "none" }}
                    >
                      {uploading ? <CircularProgress size={20} color="inherit" /> : "Upload Image"}
                      <input type="file" hidden onChange={(e) => handleImageUpload(e, setFieldValue)} />
                    </Button>
                    <Typography variant="body2" color="text.secondary">Or enter image URL</Typography>
                    <Field as={TextField} name="image" fullWidth size="small" placeholder="https://..." sx={{ flexGrow: 1 }} />
                  </Box>
                  <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: "block" }}>
                    Recommended size: 1200 x 200 (same as homepage banner ratio)
                  </Typography>
                </Grid>

                {/* Link URL */}
                <Grid item xs={12}>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>Link URL</Typography>
                  <Field as={TextField} name="linkUrl" fullWidth size="small" />
                </Grid>

                {/* Link Text */}
                <Grid item xs={12}>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>Link Text</Typography>
                  <Field as={TextField} name="linkText" fullWidth size="small" />
                </Grid>

                {/* Display Order */}
                <Grid item xs={12}>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>Display Order</Typography>
                  <Field as={TextField} name="displayOrder" type="number" fullWidth size="small" />
                  <Typography variant="caption" color="text.secondary">Lower numbers appear first in the carousel</Typography>
                </Grid>

                {/* Active Status */}
                <Grid item xs={12}>
                  <FormControlLabel
                    control={<Checkbox name="isActive" checked={values.isActive} onChange={handleChange} color="primary" />}
                    label={<Typography variant="body2">Active</Typography>}
                  />
                </Grid>

                {/* Dates */}
                <Grid item xs={12} md={6}>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>Start Date (Optional)</Typography>
                  <Field as={TextField} name="startDate" type="datetime-local" fullWidth size="small" InputLabelProps={{ shrink: true }} />
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>End Date (Optional)</Typography>
                  <Field as={TextField} name="endDate" type="datetime-local" fullWidth size="small" InputLabelProps={{ shrink: true }} />
                </Grid>

                {/* Actions */}
                <Grid item xs={12}>
                  <Divider sx={{ my: 2 }} />
                  <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
                    <Button variant="text" sx={{ color: "#6b7280", textTransform: "none" }}>Cancel</Button>
                    <Button
                      type="submit"
                      variant="contained"
                      sx={{ bgcolor: "#22c55e", "&:hover": { bgcolor: "#16a34a" }, textTransform: "none", px: 3 }}
                    >
                      {editingBanner ? "Update Banner" : "Create Banner"}
                    </Button>
                  </Box>
                </Grid>

              </Grid>
            </Form>
          )}
        </Formik>
      </Paper>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
}