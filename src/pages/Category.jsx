/* eslint-disable */
import axios from "axios";
import { Field, Formik, Form } from "formik";
import React, { useState, useEffect } from "react";
import { MdEdit, MdDelete, MdClear, MdSearch, MdCloudUpload } from "react-icons/md";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  IconButton,
  Paper,
  MenuItem,
  TextField,
  Typography,
  Divider,
  Breadcrumbs,
  Link,
  Snackbar
} from "@mui/material";

/** * ==========================================
 * API SERVICE LAYER IMPORT
 * ==========================================
 * These functions handle the communication with your backend.
 * getCategories    -> GET /api/categories (Retrieves list)
 * createCategory   -> POST /api/categories (Creates new record)
 * updateCategory   -> PUT /api/categories/:id (Edits existing record)
 * deleteCategory   -> DELETE /api/categories/:id (Removes record)
 */
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "src/services/categoryService";

/**
 * ==========================================
 * EXTERNAL API CONFIG (CLOUDINARY)
 * ==========================================
 */
const CLOUDINARY_UPLOAD_PRESET = "marketdata";
const CLOUDINARY_CLOUD_NAME = "dk4ha77nw";

export default function Category() {
  const [categories, setCategories] = useState([]);
  const [editingCategory, setEditingCategory] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  /**
   * [API READ] - FETCH ALL DATA
   * Triggered on component mount to populate the list and dropdowns.
   */
  const fetchCategories = async () => {
    setLoading(true);
    try {
      // API CALL: Executes the GET request via the service layer
      const data = await getCategories();
      setCategories(data.categories || []);
    } catch (error) {
      setSnackbar({ open: true, message: "Failed to fetch categories from API", severity: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  /**
   * [EXTERNAL API UPLOAD] - CLOUDINARY
   * Uploads the file to Cloudinary and returns the hosted HTTPS URL.
   */
  const uploadImageToCloudinary = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

    // API CALL: POST to Cloudinary's media servers
    const response = await axios.post(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
      formData
    );
    return response.data.secure_url; 
  };

  /**
   * [IMAGE HANDLER] - ORCHESTRATION
   */
  const handleImageUpload = async (event, setFieldValue) => {
    const file = event.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      // Step 1: Hit External API
      const imageUrl = await uploadImageToCloudinary(file);
      // Step 2: Update Local Form State with the API response
      setFieldValue("image", imageUrl); 
      setSnackbar({ open: true, message: "Image uploaded to cloud", severity: "success" });
    } catch (error) {
      setSnackbar({ open: true, message: "Cloudinary upload failed", severity: "error" });
    } finally {
      setUploading(false);
    }
  };

  /**
   * [API CREATE / UPDATE] - SUBMIT FORM
   */
  const handleSubmit = async (values, { resetForm }) => {
    try {
      if (editingCategory) {
        // API CALL: PUT (Update existing resource)
        await updateCategory(editingCategory._id, values);
        setSnackbar({ open: true, message: "Category updated successfully", severity: "success" });
      } else {
        // API CALL: POST (Create new resource)
        await createCategory(values);
        setSnackbar({ open: true, message: "Category created successfully", severity: "success" });
      }

      // Cleanup: Clear form and re-fetch list from the database
      resetForm();
      setEditingCategory(null);
      fetchCategories(); 
    } catch (error) {
      setSnackbar({ open: true, message: "Backend API Error: Could not save", severity: "error" });
    }
  };

  /**
   * [API DELETE] - REMOVE DATA
   */
  const handleDelete = async (id) => {
    if (!window.confirm("Permanent delete? This cannot be undone.")) return;
    
    try {
      // API CALL: DELETE targeting specific unique ID
      await deleteCategory(id);
      fetchCategories(); // Sync UI with database
      setSnackbar({ open: true, message: "Category deleted", severity: "success" });
    } catch (error) {
      setSnackbar({ open: true, message: "Delete failed on the server", severity: "error" });
    }
  };

  return (
    // "width: 100%" ensures the page stretches to fill its parent container
    <Box sx={{ p: 3, width: "100%" }}>
      
      {/* HEADER & BREADCRUMBS */}
      <Breadcrumbs sx={{ mb: 1, fontSize: "12px" }}>
        <Link underline="hover" color="inherit" href="#">Admin</Link>
        <Typography color="text.primary" sx={{ fontSize: "12px" }}>Categories</Typography>
      </Breadcrumbs>
      
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        {editingCategory ? "Edit Category" : "Create New Category"}
      </Typography>

      {/* FORM CONTAINER - Now Full Width */}
      <Paper sx={{ p: 4, borderRadius: 2, boxShadow: "0px 2px 4px rgba(0,0,0,0.05)", width: "100%" }}>
        <Formik
          initialValues={{
            name: editingCategory?.name || "",
            slug: editingCategory?.slug || "",
            parentCategory: editingCategory?.parentCategory || "none",
            sortOrder: editingCategory?.sortOrder || 0,
            description: editingCategory?.description || "",
            image: editingCategory?.image || "",
          }}
          enableReinitialize
          onSubmit={handleSubmit}
        >
          {({ setFieldValue, values, resetForm }) => (
            <Form>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                
                {/* [DATA FIELD] Name */}
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>Name *</Typography>
                  <Field as={TextField} name="name" fullWidth size="small" placeholder="Category Name" />
                </Box>

                {/* [DATA FIELD] Slug */}
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>Slug *</Typography>
                  <Field as={TextField} name="slug" fullWidth size="small" placeholder="category-slug" />
                </Box>

                {/* [DATA FIELD] Parent Category Selection */}
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>Parent Category</Typography>
                  <Field as={TextField} select name="parentCategory" fullWidth size="small">
                    <MenuItem value="none">None (Top-level category)</MenuItem>
                    {/* List is populated by the fetchCategories API call */}
                    {categories.map((cat) => (
                      <MenuItem key={cat._id} value={cat._id}>{cat.name}</MenuItem>
                    ))}
                  </Field>
                </Box>

                {/* [DATA FIELD] Sort Order */}
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>Sort Order</Typography>
                  <Field as={TextField} name="sortOrder" type="number" fullWidth size="small" />
                </Box>

                {/* [DATA FIELD] Description */}
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>Description</Typography>
                  <Field
                    as={TextField}
                    name="description"
                    multiline
                    rows={4}
                    fullWidth
                    placeholder="Category description (formatting supported)..."
                    sx={{ bgcolor: "#fafafa" }}
                  />
                </Box>

                {/* [DATA FIELD] Image Handling */}
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>Category Image</Typography>
                  <Box sx={{ display: "flex", gap: 2, alignItems: "center", flexWrap: "wrap" }}>
                    <Button
                      variant="contained"
                      component="label"
                      startIcon={uploading ? <CircularProgress size={20} color="inherit" /> : <MdCloudUpload />}
                      sx={{ 
                        bgcolor: "#22c55e", 
                        "&:hover": { bgcolor: "#16a34a" }, 
                        textTransform: "none",
                        whiteSpace: "nowrap"
                      }}
                    >
                      {uploading ? "Uploading..." : "Choose Image (uploads immediately)"}
                      <input type="file" hidden onChange={(e) => handleImageUpload(e, setFieldValue)} />
                    </Button>
                    <Typography variant="body2" color="text.secondary">Or</Typography>
                    <Field as={TextField} name="image" placeholder="Enter image URL" size="small" sx={{ flexGrow: 1 }} />
                  </Box>
                  
                  {/* API DATA PREVIEW */}
                  {values.image && (
                    <Box sx={{ mt: 2, p: 1, border: "1px solid #eee", width: "fit-content", borderRadius: 1 }}>
                      <img src={values.image} alt="Preview" style={{ height: "100px", borderRadius: "4px" }} />
                    </Box>
                  )}
                </Box>

                <Divider />

                {/* [ACTION BUTTONS] Triggering the Create/Update API calls */}
                <Box sx={{ display: "flex", gap: 2 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    sx={{ bgcolor: "#22c55e", "&:hover": { bgcolor: "#16a34a" }, textTransform: "none", px: 4 }}
                  >
                    {editingCategory ? "Update Category" : "Create Category"}
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={() => {
                      setEditingCategory(null);
                      resetForm();
                    }}
                    sx={{ color: "#64748b", borderColor: "#cbd5e1", textTransform: "none" }}
                  >
                    Cancel
                  </Button>
                </Box>

              </Box>
            </Form>
          )}
        </Formik>
      </Paper>

      {/* FEEDBACK NOTIFICATION */}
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