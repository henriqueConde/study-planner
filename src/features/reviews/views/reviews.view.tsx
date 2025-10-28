"use client";
import {
  Box,
  Stack,
  Typography,
  Chip,
  Card,
  CardContent,
  Button,
  CircularProgress,
  TextField,
} from "@mui/material";

type VerificationArtifact =
  | { type: "Text"; text: string }
  | { type: "Audio"; url: string };

export function ReviewsView({
  isLoading,
  filters,
  items,
  actions,
}: {
  isLoading: boolean;
  filters: {
    date: string;
    setDate: (v: string) => void;
    subjectId?: string;
    setSubjectId: (v?: string) => void;
    step?: number;
    setStep: (v?: number) => void;
    overdueOnly: boolean;
    setOverdueOnly: (v: boolean) => void;
  };
  items: Array<{
    id: string;
    subjectName?: string;
    contentTitle?: string;
    step: number;
    dueAt: string;
    status: string;
    durationMin?: number;
  }>;
  actions: {
    onComplete: (id: string, artifact: VerificationArtifact) => void;
    onRescheduleNextWindow: (ids: string[]) => void;
  };
}) {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Reviews
      </Typography>
      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <TextField
          size="small"
          type="date"
          value={filters.date}
          onChange={(e) => filters.setDate(e.target.value)}
        />
        <TextField
          size="small"
          label="Step (1|2|7|14|28)"
          value={filters.step ?? ""}
          onChange={(e) =>
            filters.setStep(e.target.value ? Number(e.target.value) : undefined)
          }
        />
        <TextField
          size="small"
          label="Subject Id"
          value={filters.subjectId ?? ""}
          onChange={(e) => filters.setSubjectId(e.target.value || undefined)}
        />
        <Chip
          clickable
          color={filters.overdueOnly ? "primary" : "default"}
          onClick={() => filters.setOverdueOnly(!filters.overdueOnly)}
          label="Overdue only"
        />
      </Stack>

      {isLoading ? (
        <CircularProgress size={22} />
      ) : (
        <Stack spacing={1}>
          {items.map((it) => (
            <Card key={it.id} variant="outlined">
              <CardContent>
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                >
                  <Stack>
                    <Typography variant="subtitle1">
                      {it.contentTitle || it.subjectName || "Review"}
                    </Typography>
                    <Stack direction="row" spacing={1}>
                      <Chip size="small" label={`Step D+${it.step}`} />
                      <Chip
                        size="small"
                        label={new Date(it.dueAt).toLocaleString()}
                      />
                      {it.durationMin != null && (
                        <Chip size="small" label={`${it.durationMin} min`} />
                      )}
                    </Stack>
                  </Stack>
                  <Stack direction="row" spacing={1}>
                    <Button
                      size="small"
                      variant="contained"
                      onClick={() =>
                        actions.onComplete(it.id, {
                          type: "Text",
                          text: "Verified",
                        })
                      }
                    >
                      Complete
                    </Button>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}
    </Box>
  );
}
