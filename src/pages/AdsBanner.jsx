/* eslint-disable */
import { Formik, Form } from "formik";
import React, { useState, useEffect } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Paper,
  MenuItem,
  TextField,
  Typography,
  Snackbar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  TablePagination,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  Stack,
  Tooltip,
  ToggleButton,
  ToggleButtonGroup,
  FormControlLabel,
  Switch,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

import {
  MdCloudUpload,
  MdEdit,
  MdDelete,
  MdRefresh,
  MdAdd,
  MdClose,
  MdSearch,
  MdClear,
} from "react-icons/md";
import { createBanner, deleteBanner, getBanners, toggleBannerStatus, updateBanner } from "src/services/BannerService";


export default function Banner() {
  const [banners, setBanners] = useState([]);
  const [editingBanner, setEditingBanner] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);

  const fetchBanners = async () => {
    setLoading(true);
    try {
      const res = await getBanners();
      setBanners(res.data || []);
    } catch {
      setSnackbar({ open: true, message: "Fetch failed", severity: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  // Filter banners
  const filteredBanners = banners.filter((banner) => {
    const matchSearch = banner.title?.toLowerCase().includes(search.toLowerCase()) ||
                       banner.description?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" ? true : 
                       statusFilter === "active" ? banner.isActive : !banner.isActive;
    return matchSearch && matchStatus;
  });

  const paginatedBanners = filteredBanners.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const handleSubmit = async (values, { resetForm, setSubmitting }) => {
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("title", values.title);
      formData.append("description", values.description || "");
      formData.append("isActive", values.isActive ? "true" : "false");
      formData.append("startDate", values.startDate);
      formData.append("endDate", values.endDate);
      
      if (values.image) {
        formData.append("image", values.image);
      }

      if (editingBanner) {
        await updateBanner(editingBanner._id, formData);
      } else {
        await createBanner(formData);
      }

      resetForm();
      setEditingBanner(null);
      setImagePreview(null);
      setFormDialogOpen(false);
      fetchBanners();
      setSnackbar({ 
        open: true, 
        message: `Banner ${editingBanner ? 'updated' : 'created'} successfully!`, 
        severity: "success" 
      });
    } catch (error) {
      setSnackbar({ 
        open: true, 
        message: error.response?.data?.message || "Error saving banner", 
        severity: "error" 
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this banner?")) return;
    try {
      await deleteBanner(id);
      fetchBanners();
      setSnackbar({ open: true, message: "Banner deleted successfully", severity: "success" });
    } catch {
      setSnackbar({ open: true, message: "Delete failed", severity: "error" });
    }
  };

  const handleToggleStatus = async (id, currentStatus) => {
    try {
      await toggleBannerStatus(id);
      fetchBanners();
      setSnackbar({ open: true, message: `Banner ${currentStatus ? 'deactivated' : 'activated'}`, severity: "success" });
    } catch {
      setSnackbar({ open: true, message: "Status update failed", severity: "error" });
    }
  };

  const handleEdit = (banner) => {
    setEditingBanner(banner);
    setImagePreview(banner.image?.url || null);
    setFormDialogOpen(true);
  };

  const handleAddNew = () => {
    setEditingBanner(null);
    setImagePreview(null);
    setFormDialogOpen(true);
  };

  const handleImageUpload = (e, setFieldValue) => {
    const file = e.target.files[0];
    if (file) {
      setFieldValue("image", file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const getInitialValues = () => {
    if (editingBanner) {
      return {
        title: editingBanner.title || "",
        description: editingBanner.description || "",
        isActive: editingBanner.isActive === true,
        startDate: editingBanner.startDate?.split('T')[0] || "",
        endDate: editingBanner.endDate?.split('T')[0] || "",
        image: null,
      };
    }
    return {
      title: "",
      description: "",
      isActive: true,
      startDate: "",
      endDate: "",
      image: null,
    };
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight="bold">Banner Management</Typography>
        <Stack direction="row" spacing={2}>
          <Button variant="contained" startIcon={<MdAdd />} onClick={handleAddNew}>
            Add New Banner
          </Button>
          <Tooltip title="Refresh">
            <IconButton onClick={fetchBanners}><MdRefresh /></IconButton>
          </Tooltip>
        </Stack>
      </Box>

      {/* Filters */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Stack direction="row" spacing={2}>
          <TextField
            size="small"
            placeholder="Search banners..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: <InputAdornment position="start"><MdSearch /></InputAdornment>,
              endAdornment: search && (
                <IconButton size="small" onClick={() => setSearch("")}><MdClear /></IconButton>
              ),
            }}
            sx={{ width: 300 }}
          />
          <FormControl size="small" sx={{ width: 150 }}>
            <InputLabel>Status</InputLabel>
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} label="Status">
              <MenuItem value="all">All</MenuItem>
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      </Paper>

      {/* Table */}
      {loading ? (
        <Box display="flex" justifyContent="center" p={5}><CircularProgress /></Box>
      ) : (
        <Paper>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Image</TableCell>
                  <TableCell>Title</TableCell>
                  <TableCell>Description</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Start Date</TableCell>
                  <TableCell>End Date</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedBanners.map((banner) => (
                  <TableRow key={banner._id} hover>
                    <TableCell>
                      {banner.image?.url && (
                        <img src={banner.image.url} height={50} style={{ objectFit: "cover", borderRadius: 4 }} alt={banner.title} />
                      )}
                    </TableCell>
                    <TableCell><Typography variant="body2" fontWeight="medium">{banner.title}</Typography></TableCell>
                    <TableCell><Typography variant="caption" color="textSecondary">{banner.description?.substring(0, 50)}</Typography></TableCell>
                    <TableCell>
                      <Chip 
                        label={banner.isActive ? "Active" : "Inactive"} 
                        color={banner.isActive ? "success" : "default"} 
                        size="small"
                        onClick={() => handleToggleStatus(banner._id, banner.isActive)}
                        sx={{ cursor: "pointer" }}
                      />
                    </TableCell>
                    <TableCell><Typography variant="caption">{new Date(banner.startDate).toLocaleDateString()}</Typography></TableCell>
                    <TableCell><Typography variant="caption">{new Date(banner.endDate).toLocaleDateString()}</Typography></TableCell>
                    <TableCell>
                      <Tooltip title="Edit"><IconButton size="small" onClick={() => handleEdit(banner)}><MdEdit /></IconButton></Tooltip>
                      <Tooltip title="Delete"><IconButton size="small" onClick={() => handleDelete(banner._id)}><MdDelete /></IconButton></Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          
          <TablePagination
            component="div"
            count={filteredBanners.length}
            page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
          />
        </Paper>
      )}

      {/* Form Dialog */}
      <Dialog open={formDialogOpen} onClose={() => setFormDialogOpen(false)} maxWidth="sm" fullWidth>
        <Formik initialValues={getInitialValues()} onSubmit={handleSubmit} enableReinitialize>
          {({ values, setFieldValue, isSubmitting, handleChange, handleBlur }) => (
            <Form>
              <DialogTitle>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6">{editingBanner ? "Edit Banner" : "Create New Banner"}</Typography>
                  <IconButton onClick={() => setFormDialogOpen(false)}><MdClose /></IconButton>
                </Box>
              </DialogTitle>
              <DialogContent>
                <Stack spacing={2} sx={{ mt: 1 }}>
                  {/* Image Upload */}
                  <Box>
                    <Typography variant="subtitle2" gutterBottom>Banner Image</Typography>
                    <Box sx={{ border: "2px dashed", borderColor: "divider", borderRadius: 2, p: 2, textAlign: "center", cursor: "pointer", "&:hover": { borderColor: "primary.main" } }}
                      onClick={() => document.getElementById("imageUpload").click()}>
                      <input id="imageUpload" type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => handleImageUpload(e, setFieldValue)} />
                      {imagePreview ? 
                        <img src={imagePreview} alt="Preview" style={{ maxHeight: 150, maxWidth: "100%", objectFit: "contain" }} />
                        : <Box><MdCloudUpload size={40} color="#666" /><Typography variant="body2" color="textSecondary">Click to upload image</Typography></Box>
                      }
                    </Box>
                  </Box>

                  <TextField fullWidth name="title" label="Title" value={values.title} onChange={handleChange} onBlur={handleBlur} required />
                  <TextField fullWidth name="description" label="Description" multiline rows={2} value={values.description} onChange={handleChange} onBlur={handleBlur} />
                  
                  <TextField fullWidth type="date" name="startDate" label="Start Date" value={values.startDate} onChange={handleChange} onBlur={handleBlur} InputLabelProps={{ shrink: true }} required />
                  <TextField fullWidth type="date" name="endDate" label="End Date" value={values.endDate} onChange={handleChange} onBlur={handleBlur} InputLabelProps={{ shrink: true }} required />
                  
                  <FormControlLabel
                    control={<Switch name="isActive" checked={values.isActive} onChange={handleChange} color="primary" />}
                    label="Active"
                  />
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 2 }}>
                <Button onClick={() => setFormDialogOpen(false)}>Cancel</Button>
                <Button type="submit" variant="contained" disabled={isSubmitting}>
                  {isSubmitting ? "Saving..." : editingBanner ? "Update" : "Create"}
                </Button>
              </DialogActions>
            </Form>
          )}
        </Formik>
      </Dialog>

      <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={() => setSnackbar({ ...snackbar, open: false })} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
}