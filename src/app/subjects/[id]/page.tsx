"use client";
import { useEffect, useMemo, useState } from "react";
import { useCreateContent } from "@/services/contents/queries";
import { useUser } from "@clerk/nextjs";
import { useParams } from "next/navigation";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
  Typography,
  CircularProgress,
} from "@mui/material";

export default function SubjectPage() {
  const { user } = useUser();
  const params = useParams();
  const subjectId = useMemo(() => String(params?.id ?? ""), [params]);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState(20);
  const [sourceUrl, setSourceUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
  }, [user]);

  const createContentMutation = useCreateContent();
  const handleCreate = async (override = false) => {
    try {
      setLoading(true);
      setError(null);
      await createContentMutation.mutateAsync({
        subjectId,
        title,
        estConsumeMin: duration,
        sourceUrl: sourceUrl || undefined,
        override,
      });
      setOpen(false);
      setTitle("");
      setDuration(20);
      setSourceUrl("");
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      // if back returns structured 409 via error.message, we can parse; for now just show message
      setError(msg || "Failed to create content");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography variant="h5">Subject</Typography>
        <Button variant="contained" onClick={() => setOpen(true)}>
          New Content
        </Button>
      </Stack>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>New Content</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              fullWidth
            />
            <TextField
              label="Source URL (optional)"
              value={sourceUrl}
              onChange={(e) => setSourceUrl(e.target.value)}
              fullWidth
            />
            <TextField
              label="Estimated duration (min)"
              type="number"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              fullWidth
            />
            {error && (
              <Typography color="error" variant="body2">
                {error}
              </Typography>
            )}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button
            onClick={() => handleCreate()}
            disabled={loading || !title || duration <= 0}
          >
            {loading ? <CircularProgress size={20} /> : "Create"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
