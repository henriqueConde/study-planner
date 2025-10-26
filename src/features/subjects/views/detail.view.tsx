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

type SubjectDetailViewProps = {
  creation: {
    open: boolean;
    setOpen: (v: boolean) => void;
    title: string;
    setTitle: (v: string) => void;
    duration: number;
    setDuration: (v: number) => void;
    sourceUrl: string;
    setSourceUrl: (v: string) => void;
    loading: boolean;
    error: string | null;
    create: (override?: boolean) => Promise<void>;
  };
};

export function SubjectDetailView({ creation }: SubjectDetailViewProps) {
  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography variant="h5">Subject</Typography>
        <Button variant="contained" onClick={() => creation.setOpen(true)}>
          New Content
        </Button>
      </Stack>

      <Dialog
        open={creation.open}
        onClose={() => creation.setOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>New Content</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Title"
              value={creation.title}
              onChange={(e) => creation.setTitle(e.target.value)}
              fullWidth
            />
            <TextField
              label="Source URL (optional)"
              value={creation.sourceUrl}
              onChange={(e) => creation.setSourceUrl(e.target.value)}
              fullWidth
            />
            <TextField
              label="Estimated duration (min)"
              type="number"
              value={creation.duration}
              onChange={(e) => creation.setDuration(Number(e.target.value))}
              fullWidth
            />
            {creation.error && (
              <Typography color="error" variant="body2">
                {creation.error}
              </Typography>
            )}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => creation.setOpen(false)}>Cancel</Button>
          <Button
            onClick={() => creation.create()}
            disabled={
              creation.loading || !creation.title || creation.duration <= 0
            }
          >
            {creation.loading ? <CircularProgress size={20} /> : "Create"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
