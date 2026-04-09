/* eslint-disable */
import { Formik, Form } from "formik";
import React, { useState, useEffect } from "react";
import {
  Alert, Box, Button, CircularProgress, Paper, MenuItem, TextField, Typography,
  Snackbar, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  IconButton, Chip, TablePagination, InputAdornment, FormControl, InputLabel,
  Select, Stack, Tooltip, Dialog, DialogTitle, DialogContent, DialogActions,
} from "@mui/material";
import {
  MdCloudUpload, MdEdit, MdDelete, MdRefresh, MdAdd, MdClose, MdSearch,
  MdClear, MdLocationOn, MdLink, MdFormatBold, MdFormatItalic,
  MdFormatUnderlined, MdFormatStrikethrough, MdFormatListBulleted,
  MdFormatListNumbered, MdFormatQuote, MdHorizontalRule, MdUndo, MdRedo, MdClearAll,
} from "react-icons/md";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";

import { createEvent, deleteEvent, getEvents, updateEvent } from "src/services/SubcategoryService";

// ─── Rich Text Editor ─────────────────────────────────────────────────────────
const RichTextEditor = ({ value, onChange }) => {
  const editor = useEditor({
    extensions: [StarterKit, Underline],
    content: value || "",
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || "");
    }
  }, [value]);

  if (!editor) return null;

  const charCount = editor.getText().length;
  const wordCount = editor.getText().trim().split(/\s+/).filter(Boolean).length;

  const Divider = () => (
    <Box component="span" sx={{ display: "inline-block", width: "1px", height: 16, bgcolor: "#d0d5dd", mx: 0.5, verticalAlign: "middle" }} />
  );

  const TBtn = ({ onClick, active, title, children }) => (
    <Tooltip title={title} placement="top">
      <Box
        component="span"
        onMouseDown={(e) => { e.preventDefault(); onClick(); }}
        sx={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 28,
          height: 26,
          borderRadius: "4px",
          cursor: "pointer",
          fontSize: 13,
          fontWeight: active ? 700 : 500,
          color: active ? "#1976d2" : "#444",
          bgcolor: active ? "#e3f2fd" : "transparent",
          border: active ? "1px solid #90caf9" : "1px solid transparent",
          transition: "all 0.15s",
          userSelect: "none",
          "&:hover": {
            bgcolor: active ? "#bbdefb" : "#f0f4f8",
            color: active ? "#1565c0" : "#111",
          },
        }}
      >
        {children}
      </Box>
    </Tooltip>
  );

  return (
    <Box
      sx={{
        border: "1.5px solid #d0d5dd",
        borderRadius: "8px",
        overflow: "hidden",
        transition: "border-color 0.2s",
        "&:focus-within": {
          borderColor: "#1976d2",
          boxShadow: "0 0 0 3px rgba(25,118,210,0.1)",
        },
      }}
    >
      {/* ── Single-row Toolbar ── */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "2px",
          px: 1.5,
          py: 0.75,
          bgcolor: "#f8fafc",
          borderBottom: "1px solid #e4e7ec",
        }}
      >
        {/* History */}
        <TBtn onClick={() => editor.chain().focus().undo().run()} title="Undo"><MdUndo size={15} /></TBtn>
        <TBtn onClick={() => editor.chain().focus().redo().run()} title="Redo"><MdRedo size={15} /></TBtn>

        <Divider />

        {/* Headings */}
        {[1, 2, 3, 4].map((lvl) => (
          <TBtn key={lvl} onClick={() => editor.chain().focus().toggleHeading({ level: lvl }).run()} active={editor.isActive("heading", { level: lvl })} title={`Heading ${lvl}`}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "-0.3px" }}>H{lvl}</span>
          </TBtn>
        ))}

        <Divider />

        {/* Inline styles */}
        <TBtn onClick={() => editor.chain().focus().toggleBold().run()} active={editor.isActive("bold")} title="Bold"><MdFormatBold size={15} /></TBtn>
        <TBtn onClick={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive("italic")} title="Italic"><MdFormatItalic size={15} /></TBtn>
        <TBtn onClick={() => editor.chain().focus().toggleUnderline().run()} active={editor.isActive("underline")} title="Underline"><MdFormatUnderlined size={15} /></TBtn>
        <TBtn onClick={() => editor.chain().focus().toggleStrike().run()} active={editor.isActive("strike")} title="Strikethrough"><MdFormatStrikethrough size={15} /></TBtn>

        <Divider />

        {/* Lists */}
        <TBtn onClick={() => editor.chain().focus().toggleBulletList().run()} active={editor.isActive("bulletList")} title="Bullet List"><MdFormatListBulleted size={15} /></TBtn>
        <TBtn onClick={() => editor.chain().focus().toggleOrderedList().run()} active={editor.isActive("orderedList")} title="Numbered List"><MdFormatListNumbered size={15} /></TBtn>

        <Divider />

        {/* Block */}
        <TBtn onClick={() => editor.chain().focus().toggleBlockquote().run()} active={editor.isActive("blockquote")} title="Blockquote"><MdFormatQuote size={15} /></TBtn>
        <TBtn onClick={() => editor.chain().focus().setHorizontalRule().run()} title="Horizontal Rule"><MdHorizontalRule size={15} /></TBtn>

        <Divider />

        {/* Clear */}
        <TBtn onClick={() => editor.chain().focus().clearContent().run()} title="Clear content">
          <span style={{ fontSize: 10, fontWeight: 600, color: "#888" }}>CLR</span>
        </TBtn>
      </Box>

      {/* ── Editor Body ── */}
      <Box
        sx={{
          px: 2,
          py: 1.5,
          minHeight: 180,
          bgcolor: "#fff",
          "& .ProseMirror": {
            outline: "none",
            minHeight: 160,
            fontSize: "14px",
            lineHeight: 1.75,
            color: "#1a1a2e",
            fontFamily: "'Segoe UI', system-ui, sans-serif",
            "& p": { margin: "0 0 8px 0" },
            "& p:last-child": { marginBottom: 0 },
            "& h1": { fontSize: "1.4rem", fontWeight: 700, margin: "8px 0 4px" },
            "& h2": { fontSize: "1.2rem", fontWeight: 700, margin: "8px 0 4px" },
            "& h3": { fontSize: "1.05rem", fontWeight: 700, margin: "8px 0 4px" },
            "& h4": { fontSize: "0.95rem", fontWeight: 700, margin: "8px 0 4px" },
            "& ul, & ol": { paddingLeft: "20px", margin: "4px 0" },
            "& li": { marginBottom: "2px" },
            "& blockquote": {
              borderLeft: "3px solid #1976d2",
              paddingLeft: "12px",
              marginLeft: 0,
              color: "#555",
              fontStyle: "italic",
            },
            "& hr": {
              border: "none",
              borderTop: "1px solid #e4e7ec",
              margin: "10px 0",
            },
            "& p.is-editor-empty:first-of-type::before": {
              content: '"Event description (formatting supported)..."',
              color: "#aaa",
              pointerEvents: "none",
              float: "left",
              height: 0,
            },
          },
        }}
      >
        <EditorContent editor={editor} />
      </Box>

      {/* ── Footer ── */}
      <Box
        sx={{
          px: 2,
          py: 0.6,
          bgcolor: "#f8fafc",
          borderTop: "1px solid #e4e7ec",
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <Typography sx={{ fontSize: 11, color: "#9aa5b4", fontFamily: "monospace" }}>
          {charCount} characters · {wordCount} words
        </Typography>
      </Box>
    </Box>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function Event() {
  const [events, setEvents] = useState([]);
  const [editingEvent, setEditingEvent] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await getEvents();
      setEvents(res.data || []);
    } catch {
      setSnackbar({ open: true, message: "Fetch failed", severity: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchEvents(); }, []);

  const filteredEvents = events.filter((event) => {
    const matchSearch =
      event.title?.toLowerCase().includes(search.toLowerCase()) ||
      event.location?.toLowerCase().includes(search.toLowerCase()) ||
      event.excerpt?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" ? true : event.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const paginatedEvents = filteredEvents.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const handleSubmit = async (values, { resetForm, setSubmitting }) => {
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("title", values.title);
      formData.append("location", values.location);
      formData.append("eventDate", values.eventDate);
      formData.append("eventTime", values.eventTime || "");
      formData.append("excerpt", values.excerpt || "");
      formData.append("description", values.description || "");
      formData.append("externalUrl", values.externalUrl || "");
      formData.append("status", values.status);
      const slug = values.slug || values.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      formData.append("slug", slug);
      if (values.eventImage) formData.append("eventImage", values.eventImage);

      if (editingEvent) {
        await updateEvent(editingEvent._id, formData);
      } else {
        await createEvent(formData);
      }

      resetForm();
      setEditingEvent(null);
      setImagePreview(null);
      setFormDialogOpen(false);
      fetchEvents();
      setSnackbar({ open: true, message: `Event ${editingEvent ? "updated" : "created"} successfully!`, severity: "success" });
    } catch (error) {
      setSnackbar({ open: true, message: error.response?.data?.message || "Error saving event", severity: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this event?")) return;
    try {
      await deleteEvent(id);
      fetchEvents();
      setSnackbar({ open: true, message: "Event deleted successfully", severity: "success" });
    } catch {
      setSnackbar({ open: true, message: "Delete failed", severity: "error" });
    }
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setImagePreview(event.eventImage?.url || null);
    setFormDialogOpen(true);
  };

  const handleAddNew = () => {
    setEditingEvent(null);
    setImagePreview(null);
    setFormDialogOpen(true);
  };

  const handleImageUpload = (e, setFieldValue) => {
    const file = e.target.files[0];
    if (file) {
      setFieldValue("eventImage", file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const getInitialValues = () => {
    if (editingEvent) {
      return {
        title: editingEvent.title || "",
        slug: editingEvent.slug || "",
        location: editingEvent.location || "",
        eventDate: editingEvent.eventDate?.split("T")[0] || "",
        eventTime: editingEvent.eventTime || "",
        excerpt: editingEvent.excerpt || "",
        description: editingEvent.description || "",
        eventImage: null,
        externalUrl: editingEvent.externalUrl || "",
        status: editingEvent.status || "upcoming",
      };
    }
    return { title: "", slug: "", location: "", eventDate: "", eventTime: "", excerpt: "", description: "", eventImage: null, externalUrl: "", status: "upcoming" };
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "upcoming": return "info";
      case "ongoing": return "warning";
      case "completed": return "success";
      case "cancelled": return "error";
      default: return "default";
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight="bold">Event Management</Typography>
        <Stack direction="row" spacing={2}>
          <Button variant="contained" startIcon={<MdAdd />} onClick={handleAddNew}>Add New Event</Button>
          <Tooltip title="Refresh"><IconButton onClick={fetchEvents}><MdRefresh /></IconButton></Tooltip>
        </Stack>
      </Box>

      {/* Filters */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Stack direction="row" spacing={2}>
          <TextField
            size="small" placeholder="Search events..." value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: <InputAdornment position="start"><MdSearch /></InputAdornment>,
              endAdornment: search && <IconButton size="small" onClick={() => setSearch("")}><MdClear /></IconButton>,
            }}
            sx={{ width: 300 }}
          />
          <FormControl size="small" sx={{ width: 150 }}>
            <InputLabel>Status</InputLabel>
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} label="Status">
              <MenuItem value="all">All</MenuItem>
              <MenuItem value="upcoming">Upcoming</MenuItem>
              <MenuItem value="ongoing">Ongoing</MenuItem>
              <MenuItem value="completed">Completed</MenuItem>
              <MenuItem value="cancelled">Cancelled</MenuItem>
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
                  <TableCell>Location</TableCell>
                  <TableCell>Date & Time</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedEvents.map((event) => (
                  <TableRow key={event._id} hover>
                    <TableCell>
                      {event.eventImage?.url ? (
                        <img src={event.eventImage.url} height={50} style={{ objectFit: "cover", borderRadius: 4 }} alt={event.title} />
                      ) : (
                        <Box sx={{ width: 50, height: 50, bgcolor: "#f0f0f0", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 1 }}>
                          <MdCloudUpload size={24} color="#999" />
                        </Box>
                      )}
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight="medium">{event.title}</Typography>
                      <Typography variant="caption" color="textSecondary">Slug: {event.slug}</Typography>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" alignItems="center" spacing={0.5}>
                        <MdLocationOn size={14} />
                        <Typography variant="body2">{event.location}</Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{new Date(event.eventDate).toLocaleDateString()}</Typography>
                      {event.eventTime && <Typography variant="caption" color="textSecondary">{event.eventTime}</Typography>}
                    </TableCell>
                    <TableCell>
                      <Chip label={event.status} color={getStatusColor(event.status)} size="small" />
                    </TableCell>
                    <TableCell>
                      <Tooltip title="Edit"><IconButton size="small" onClick={() => handleEdit(event)}><MdEdit /></IconButton></Tooltip>
                      <Tooltip title="Delete"><IconButton size="small" onClick={() => handleDelete(event._id)}><MdDelete /></IconButton></Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            component="div" count={filteredEvents.length} page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
          />
        </Paper>
      )}

      {/* Form Dialog */}
      <Dialog open={formDialogOpen} onClose={() => setFormDialogOpen(false)} maxWidth="md" fullWidth>
        <Formik initialValues={getInitialValues()} onSubmit={handleSubmit} enableReinitialize>
          {({ values, setFieldValue, isSubmitting, handleChange, handleBlur }) => (
            <Form>
              <DialogTitle>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" fontWeight={600}>{editingEvent ? "Edit Event" : "Create New Event"}</Typography>
                  <IconButton onClick={() => setFormDialogOpen(false)}><MdClose /></IconButton>
                </Box>
              </DialogTitle>

              <DialogContent dividers>
                <Stack spacing={2.5} sx={{ mt: 0.5 }}>

                  {/* Image Upload */}
                  <Box>
                    <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, color: "text.secondary", fontSize: 12, textTransform: "uppercase", letterSpacing: 0.5 }}>
                      Event Image
                    </Typography>
                    <Box
                      onClick={() => document.getElementById("imageUpload").click()}
                      sx={{
                        border: "2px dashed #d0d5dd",
                        borderRadius: 2,
                        p: 2,
                        textAlign: "center",
                        cursor: "pointer",
                        transition: "all 0.2s",
                        "&:hover": { borderColor: "#1976d2", bgcolor: "#f0f7ff" },
                      }}
                    >
                      <input id="imageUpload" type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => handleImageUpload(e, setFieldValue)} />
                      {imagePreview ? (
                        <img src={imagePreview} alt="Preview" style={{ maxHeight: 150, maxWidth: "100%", objectFit: "contain", borderRadius: 6 }} />
                      ) : (
                        <Box>
                          <MdCloudUpload size={36} color="#aaa" />
                          <Typography variant="body2" color="text.disabled" mt={0.5}>Click to upload event image</Typography>
                        </Box>
                      )}
                    </Box>
                  </Box>

                  <TextField fullWidth name="title" label="Event Title" value={values.title} onChange={handleChange} onBlur={handleBlur} required size="small" />
                  <TextField fullWidth name="slug" label="Slug (Optional)" value={values.slug} onChange={handleChange} onBlur={handleBlur} size="small" helperText="Leave empty to auto-generate from title" />
                  <TextField fullWidth name="location" label="Location" value={values.location} onChange={handleChange} onBlur={handleBlur} required size="small"
                    InputProps={{ startAdornment: <InputAdornment position="start"><MdLocationOn size={16} /></InputAdornment> }} />

                  <Stack direction="row" spacing={2}>
                    <TextField fullWidth type="date" name="eventDate" label="Event Date" value={values.eventDate} onChange={handleChange} onBlur={handleBlur} InputLabelProps={{ shrink: true }} required size="small" />
                    <TextField fullWidth type="time" name="eventTime" label="Event Time" value={values.eventTime} onChange={handleChange} onBlur={handleBlur} InputLabelProps={{ shrink: true }} size="small" />
                  </Stack>

                  <FormControl fullWidth size="small">
                    <InputLabel>Status</InputLabel>
                    <Select name="status" value={values.status} onChange={handleChange} label="Status">
                      <MenuItem value="upcoming">Upcoming</MenuItem>
                      <MenuItem value="ongoing">Ongoing</MenuItem>
                      <MenuItem value="completed">Completed</MenuItem>
                      <MenuItem value="cancelled">Cancelled</MenuItem>
                    </Select>
                  </FormControl>

                  <TextField fullWidth name="excerpt" label="Short Excerpt" multiline rows={2} value={values.excerpt} onChange={handleChange} onBlur={handleBlur} size="small" helperText="Brief summary (max 500 characters)" />

                  {/* Rich Text Description */}
                  <Box>
                    <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, color: "text.secondary", fontSize: 12, textTransform: "uppercase", letterSpacing: 0.5 }}>
                      Description
                    </Typography>
                    <RichTextEditor
                      value={values.description}
                      onChange={(html) => setFieldValue("description", html)}
                    />
                  </Box>

                  <TextField fullWidth name="externalUrl" label="External URL (e.g., registration link)" value={values.externalUrl} onChange={handleChange} onBlur={handleBlur} size="small"
                    InputProps={{ startAdornment: <InputAdornment position="start"><MdLink size={16} /></InputAdornment> }} />
                </Stack>
              </DialogContent>

              <DialogActions sx={{ px: 3, py: 2 }}>
                <Button onClick={() => setFormDialogOpen(false)} variant="outlined" color="inherit">Cancel</Button>
                <Button type="submit" variant="contained" disabled={isSubmitting} sx={{ minWidth: 100 }}>
                  {isSubmitting ? "Saving..." : editingEvent ? "Update" : "Create"}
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