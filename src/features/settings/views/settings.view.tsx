"use client";
import {
  Box,
  Button,
  Stack,
  TextField,
  Typography,
  CircularProgress,
} from "@mui/material";

export function SettingsView({
  isLoading,
  fields,
  actions,
}: {
  isLoading: boolean;
  fields: { timezone: string; studyWindows: string };
  actions: {
    setTimezone: (v: string) => void;
    setStudyWindows: (v: string) => void;
    onSave: () => void;
  };
}) {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Settings
      </Typography>
      {isLoading ? (
        <CircularProgress size={22} />
      ) : (
        <Stack spacing={2} sx={{ maxWidth: 520 }}>
          <TextField
            label="Timezone"
            value={fields.timezone}
            onChange={(e) => actions.setTimezone(e.target.value)}
            fullWidth
          />
          <TextField
            label="Study windows (comma-separated, e.g., 07:00-08:00,19:00-20:00)"
            value={fields.studyWindows}
            onChange={(e) => actions.setStudyWindows(e.target.value)}
            fullWidth
          />
          <Button variant="contained" onClick={actions.onSave}>
            Save
          </Button>
        </Stack>
      )}
    </Box>
  );
}
