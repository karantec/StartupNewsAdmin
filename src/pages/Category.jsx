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
  Grid,
  Card,
  CardContent,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  Popover,
  Stack,
  Tooltip,
  Badge,
  ToggleButton,
  ToggleButtonGroup,
  FormControlLabel,
  Switch,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Checkbox,
} from "@mui/material";

import {
  MdCloudUpload,
  MdEdit,
  MdDelete,
  MdSearch,
  MdFilterList,
  MdClear,
  MdDownload,
  MdViewList,
  MdGridView,
  MdRefresh,
  MdFirstPage,
  MdLastPage,
  MdNavigateBefore,
  MdNavigateNext,
  MdAdd,
  MdClose,
} from "react-icons/md";

import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "src/services/categoryService";

export default function Category() {
  const [categories, setCategories] = useState([]);
  const [filteredCategories, setFilteredCategories] = useState([]);
  const [editingCategory, setEditingCategory] = useState(null);

  // Search and Filter States
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  
  // Pagination States
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  
  // View Mode
  const [viewMode, setViewMode] = useState("table");

  // UI States
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
  const [loading, setLoading] = useState(false);
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [selectedCategories, setSelectedCategories] = useState([]);

  // FETCH CATEGORIES
  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await getCategories();
      const categoriesData = res.data || [];
      setCategories(categoriesData);
      applyFiltersAndSorting(categoriesData);
    } catch {
      setSnackbar({ open: true, message: "Fetch failed", severity: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Apply Filters and Sorting
  const applyFiltersAndSorting = (data = categories) => {
    let filtered = [...data];

    if (search) {
      filtered = filtered.filter((cat) =>
        cat.name.toLowerCase().includes(search.toLowerCase()) ||
        cat.slug.toLowerCase().includes(search.toLowerCase()) ||
        (cat.description && cat.description.toLowerCase().includes(search.toLowerCase()))
      );
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((cat) =>
        statusFilter === "active" ? cat.isActive : !cat.isActive
      );
    }

    filtered.sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];
      
      if (sortBy === "createdAt") {
        aVal = new Date(a.createdAt);
        bVal = new Date(b.createdAt);
      } else if (typeof aVal === "string") {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }
      
      if (sortOrder === "asc") {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    setTotalCount(filtered.length);
    setFilteredCategories(filtered);
    setPage(0);
  };

  useEffect(() => {
    applyFiltersAndSorting();
  }, [search, statusFilter, sortBy, sortOrder, categories]);

  const paginatedCategories = filteredCategories.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("all");
    setSortBy("name");
    setSortOrder("asc");
    setPage(0);
  };

  const exportCSV = () => {
    const headers = ["Name", "Slug", "Description", "Status", "Created At"];
    const rows = filteredCategories.map((cat) => [
      cat.name,
      cat.slug,
      cat.description || "",
      cat.isActive ? "Active" : "Inactive",
      new Date(cat.createdAt).toLocaleDateString(),
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + 
      [headers, ...rows].map(e => e.join(",")).join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = `categories_export_${new Date().toISOString()}.csv`;
    link.click();
    setSnackbar({ open: true, message: "Export successful!", severity: "success" });
  };

  const handleBulkDelete = async () => {
    if (selectedCategories.length === 0) return;
    if (window.confirm(`Delete ${selectedCategories.length} categories?`)) {
      try {
        await Promise.all(selectedCategories.map(id => deleteCategory(id)));
        setSelectedCategories([]);
        fetchCategories();
        setSnackbar({ open: true, message: `${selectedCategories.length} categories deleted`, severity: "success" });
      } catch {
        setSnackbar({ open: true, message: "Bulk delete failed", severity: "error" });
      }
    }
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedCategories(paginatedCategories.map(cat => cat._id));
    } else {
      setSelectedCategories([]);
    }
  };

  const handleSelectCategory = (id, checked) => {
    if (checked) {
      setSelectedCategories([...selectedCategories, id]);
    } else {
      setSelectedCategories(selectedCategories.filter(catId => catId !== id));
    }
  };

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRowsPerPageChange = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const getPaginationRange = () => {
    const start = page * rowsPerPage + 1;
    const end = Math.min((page + 1) * rowsPerPage, totalCount);
    return `${start}-${end} of ${totalCount}`;
  };

  // FIXED: Submit handler with proper boolean conversion
 // FIXED: Submit handler - ensure proper data types
const handleSubmit = async (values, { resetForm, setSubmitting: setFormSubmitting }) => {
  setFormSubmitting(true);
  try {
    // Always use FormData for consistency (simpler approach)
    const formData = new FormData();
    formData.append("name", values.name);
    formData.append("slug", values.slug);
    formData.append("description", values.description || "");
    // ✅ Simple: Send as string "true" or "false"
    formData.append("isActive", values.isActive ? "true" : "false");
    
    // Only append image if it exists
    if (values.categoryImage) {
      formData.append("categoryImage", values.categoryImage);
    }

    // Make the API call
    if (editingCategory) {
      await updateCategory(editingCategory._id, formData);
    } else {
      await createCategory(formData);
    }

    setSnackbar({ 
      open: true, 
      message: `Category ${editingCategory ? 'updated' : 'created'} successfully!`, 
      severity: "success" 
    });
    
    resetForm();
    setEditingCategory(null);
    setImagePreview(null);
    setFormDialogOpen(false);
    fetchCategories();
  } catch (error) {
    console.error("Save error:", error);
    setSnackbar({ 
      open: true, 
      message: error.response?.data?.message || error.message || "Error saving category", 
      severity: "error" 
    });
  } finally {
    setFormSubmitting(false);
  }
};

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this category?")) return;
    try {
      await deleteCategory(id);
      fetchCategories();
      setSnackbar({ open: true, message: "Category deleted successfully", severity: "success" });
    } catch {
      setSnackbar({ open: true, message: "Delete failed", severity: "error" });
    }
  };

  const handleEdit = (cat) => {
    setEditingCategory(cat);
    setImagePreview(cat.categoryImage?.url || null);
    setFormDialogOpen(true);
  };

  const handleAddNew = () => {
    setEditingCategory(null);
    setImagePreview(null);
    setFormDialogOpen(true);
  };

  const handleImageUpload = (e, setFieldValue) => {
    const file = e.target.files[0];
    if (file) {
      setFieldValue("categoryImage", file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (search) count++;
    if (statusFilter !== "all") count++;
    return count;
  };

  // FIXED: Ensure boolean values
  const getInitialValues = () => {
    if (editingCategory) {
      return {
        name: editingCategory.name || "",
        slug: editingCategory.slug || "",
        description: editingCategory.description || "",
        isActive: editingCategory.isActive === true,
        categoryImage: null,
      };
    }
    return {
      name: "",
      slug: "",
      description: "",
      isActive: true,
      categoryImage: null,
    };
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight="bold">
          Category Management
        </Typography>
        <Stack direction="row" spacing={2}>
          <Button variant="contained" startIcon={<MdAdd />} onClick={handleAddNew}>
            Add New Category
          </Button>
          <Tooltip title="Refresh">
            <IconButton onClick={fetchCategories}>
              <MdRefresh />
            </IconButton>
          </Tooltip>
          <ToggleButtonGroup value={viewMode} exclusive onChange={(e, val) => val && setViewMode(val)} size="small">
            <ToggleButton value="table"><MdViewList /></ToggleButton>
            <ToggleButton value="grid"><MdGridView /></ToggleButton>
          </ToggleButtonGroup>
        </Stack>
      </Box>

      {/* Filters */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              size="small"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              InputProps={{
                startAdornment: <InputAdornment position="start"><MdSearch /></InputAdornment>,
                endAdornment: search && (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={() => setSearch("")}><MdClear /></IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Status</InputLabel>
              <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} label="Status">
                <MenuItem value="all">All</MenuItem>
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="inactive">Inactive</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Sort By</InputLabel>
              <Select value={sortBy} onChange={(e) => setSortBy(e.target.value)} label="Sort By">
                <MenuItem value="name">Name</MenuItem>
                <MenuItem value="createdAt">Date Created</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <ToggleButtonGroup value={sortOrder} exclusive onChange={(e, val) => val && setSortOrder(val)} size="small" fullWidth>
              <ToggleButton value="asc">ASC</ToggleButton>
              <ToggleButton value="desc">DESC</ToggleButton>
            </ToggleButtonGroup>
          </Grid>
          <Grid item xs={12} md={2}>
            <Stack direction="row" spacing={1}>
              <Button variant="outlined" startIcon={<MdDownload />} onClick={exportCSV}>Export</Button>
              {getActiveFilterCount() > 0 && (
                <Button variant="text" startIcon={<MdClear />} onClick={resetFilters} color="error">Clear</Button>
              )}
            </Stack>
          </Grid>
        </Grid>
      </Paper>

      {/* Results */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="body2" color="textSecondary">Showing {getPaginationRange()} results</Typography>
        {selectedCategories.length > 0 && (
          <Stack direction="row" spacing={1}>
            <Typography variant="body2">{selectedCategories.length} selected</Typography>
            <Button size="small" color="error" variant="outlined" onClick={handleBulkDelete}>Bulk Delete</Button>
            <Button size="small" onClick={() => setSelectedCategories([])}>Clear Selection</Button>
          </Stack>
        )}
      </Box>

      {/* Content */}
      {loading ? (
        <Box display="flex" justifyContent="center" p={5}><CircularProgress /></Box>
      ) : viewMode === "table" ? (
        <Paper>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={selectedCategories.length === paginatedCategories.length && paginatedCategories.length > 0}
                      indeterminate={selectedCategories.length > 0 && selectedCategories.length < paginatedCategories.length}
                      onChange={(e) => handleSelectAll(e.target.checked)}
                    />
                  </TableCell>
                  <TableCell>Image</TableCell>
                  <TableCell>Name</TableCell>
                  <TableCell>Slug</TableCell>
                  <TableCell>Description</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Created</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedCategories.map((cat) => (
                  <TableRow key={cat._id} hover>
                    <TableCell padding="checkbox">
                      <Checkbox checked={selectedCategories.includes(cat._id)} onChange={(e) => handleSelectCategory(cat._id, e.target.checked)} />
                    </TableCell>
                    <TableCell>
                      {cat.categoryImage?.url && <img src={cat.categoryImage.url} height={40} style={{ objectFit: "cover", borderRadius: 4 }} alt={cat.name} />}
                    </TableCell>
                    <TableCell><Typography variant="body2" fontWeight="medium">{cat.name}</Typography></TableCell>
                    <TableCell><Typography variant="caption" color="textSecondary">{cat.slug}</Typography></TableCell>
                    <TableCell><Typography variant="caption" color="textSecondary">{cat.description?.substring(0, 50)}</Typography></TableCell>
                    <TableCell><Chip label={cat.isActive ? "Active" : "Inactive"} color={cat.isActive ? "success" : "default"} size="small" /></TableCell>
                    <TableCell><Typography variant="caption">{new Date(cat.createdAt).toLocaleDateString()}</Typography></TableCell>
                    <TableCell>
                      <Tooltip title="Edit"><IconButton size="small" onClick={() => handleEdit(cat)}><MdEdit /></IconButton></Tooltip>
                      <Tooltip title="Delete"><IconButton size="small" onClick={() => handleDelete(cat._id)}><MdDelete /></IconButton></Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Box display="flex" justifyContent="space-between" alignItems="center" p={2}>
            <FormControl size="small" sx={{ minWidth: 100 }}>
              <Select value={rowsPerPage} onChange={handleRowsPerPageChange}>
                {[5, 10, 25, 50].map(option => <MenuItem key={option} value={option}>{option} rows</MenuItem>)}
              </Select>
            </FormControl>
            <Box display="flex" alignItems="center" gap={1}>
              <Typography variant="body2" color="textSecondary">Page {page + 1} of {Math.ceil(totalCount / rowsPerPage) || 1}</Typography>
              <IconButton onClick={() => handlePageChange(null, 0)} disabled={page === 0} size="small"><MdFirstPage /></IconButton>
              <IconButton onClick={() => handlePageChange(null, page - 1)} disabled={page === 0} size="small"><MdNavigateBefore /></IconButton>
              <IconButton onClick={() => handlePageChange(null, page + 1)} disabled={page >= Math.ceil(totalCount / rowsPerPage) - 1} size="small"><MdNavigateNext /></IconButton>
              <IconButton onClick={() => handlePageChange(null, Math.ceil(totalCount / rowsPerPage) - 1)} disabled={page >= Math.ceil(totalCount / rowsPerPage) - 1} size="small"><MdLastPage /></IconButton>
            </Box>
          </Box>
        </Paper>
      ) : (
        <Grid container spacing={2}>
          {paginatedCategories.map((cat) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={cat._id}>
              <Card>
                <CardContent>
                  <Box display="flex" justifyContent="space-between" alignItems="start">
                    {cat.categoryImage?.url && <img src={cat.categoryImage.url} height={60} style={{ objectFit: "cover", borderRadius: 8 }} alt={cat.name} />}
                    <Box>
                      <IconButton size="small" onClick={() => handleEdit(cat)}><MdEdit /></IconButton>
                      <IconButton size="small" onClick={() => handleDelete(cat._id)}><MdDelete /></IconButton>
                    </Box>
                  </Box>
                  <Typography variant="h6" mt={1}>{cat.name}</Typography>
                  <Typography variant="caption" color="textSecondary">{cat.slug}</Typography>
                  <Typography variant="body2" mt={1} color="textSecondary">{cat.description?.substring(0, 80)}</Typography>
                  <Box mt={1}><Chip label={cat.isActive ? "Active" : "Inactive"} color={cat.isActive ? "success" : "default"} size="small" /></Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Form Dialog - FIXED Switch handling */}
      <Dialog open={formDialogOpen} onClose={() => setFormDialogOpen(false)} maxWidth="sm" fullWidth>
        <Formik initialValues={getInitialValues()} onSubmit={handleSubmit} enableReinitialize>
          {({ values, setFieldValue, isSubmitting, handleChange, handleBlur }) => (
            <Form>
              <DialogTitle>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6">{editingCategory ? "Edit Category" : "Create New Category"}</Typography>
                  <IconButton onClick={() => setFormDialogOpen(false)}><MdClose /></IconButton>
                </Box>
              </DialogTitle>
              <DialogContent>
                <Stack spacing={2} sx={{ mt: 1 }}>
                  <Box>
                    <Typography variant="subtitle2" gutterBottom>Category Image</Typography>
                    <Box sx={{ border: "2px dashed", borderColor: "divider", borderRadius: 2, p: 2, textAlign: "center", cursor: "pointer", "&:hover": { borderColor: "primary.main" } }}
                      onClick={() => document.getElementById("imageUpload").click()}>
                      <input id="imageUpload" type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => handleImageUpload(e, setFieldValue)} />
                      {imagePreview ? <img src={imagePreview} alt="Preview" style={{ maxHeight: 150, maxWidth: "100%", objectFit: "contain" }} />
                        : <Box><MdCloudUpload size={40} color="#666" /><Typography variant="body2" color="textSecondary">Click to upload image</Typography></Box>}
                    </Box>
                  </Box>
                  <TextField fullWidth name="name" label="Category Name" value={values.name} onChange={handleChange} onBlur={handleBlur} required />
                  <TextField fullWidth name="slug" label="Slug" value={values.slug} onChange={handleChange} onBlur={handleBlur} helperText="URL-friendly version of the name" required />
                  <TextField fullWidth name="description" label="Description" multiline rows={3} value={values.description} onChange={handleChange} onBlur={handleBlur} />
                  
                  {/* FIXED: Switch with proper boolean handling */}
                  <FormControlLabel
                    control={
                      <Switch
                        name="isActive"
                        checked={values.isActive === true}
                        onChange={(e) => {
                          setFieldValue("isActive", e.target.checked);
                        }}
                        color="primary"
                      />
                    }
                    label="Active"
                  />
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 2 }}>
                <Button onClick={() => setFormDialogOpen(false)}>Cancel</Button>
                <Button type="submit" variant="contained" disabled={isSubmitting}>
                  {isSubmitting ? "Saving..." : editingCategory ? "Update" : "Create"}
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