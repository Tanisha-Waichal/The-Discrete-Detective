import { Dialog, DialogTitle, DialogContent, DialogActions, Button, IconButton } from "@mui/material";
import { X, FileText } from "lucide-react";

export default function StoryDialog({ open, onClose, title, children, actionLabel = "Continue" }) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth PaperProps={{ className: "story-dialog-paper" }}>
      <div className="story-dialog-mark"><FileText size={20} /></div>
      <IconButton onClick={onClose} className="story-close" aria-label="Close dialog"><X size={18} /></IconButton>
      <DialogTitle className="story-dialog-title">{title}</DialogTitle>
      <DialogContent className="story-dialog-content">{children}</DialogContent>
      <DialogActions className="story-dialog-actions"><Button variant="contained" onClick={onClose}>{actionLabel}</Button></DialogActions>
    </Dialog>
  );
}
