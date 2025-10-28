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
} from "@mui/material";

export type TodayTask = {
  id: string;
  kind: "Clarity" | "Production" | "Review" | "Anki";
  subtype?: string;
  subjectName?: string;
  contentTitle?: string;
  dueAt?: string;
  durationMin: number;
  status: "Todo" | "Doing" | "Done";
  priority: "High" | "Medium" | "Low";
};

export type TodayViewProps = {
  isLoading: boolean;
  dateLabel: string;
  windowLabel?: string;
  plannedVsDone: { planned: number; done: number };
  filters: {
    kinds: {
      clarity: boolean;
      production: boolean;
      review: boolean;
      anki: boolean;
    };
    toggle: (key: keyof TodayViewProps["filters"]["kinds"]) => void;
  };
  tasks: TodayTask[];
  onStart: (id: string) => void;
  onComplete: (id: string) => void;
};

const Ring = ({ planned, done }: { planned: number; done: number }) => (
  <Chip
    label={`Planned ${planned}m • Done ${done}m`}
    color="default"
    size="small"
  />
);

export function TodayView(props: TodayViewProps) {
  const {
    isLoading,
    dateLabel,
    windowLabel,
    plannedVsDone,
    filters,
    tasks,
    onStart,
    onComplete,
  } = props;
  return (
    <Box sx={{ p: 3 }}>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ mb: 2 }}
      >
        <Typography variant="h5">Today</Typography>
        <Stack direction="row" spacing={1} alignItems="center">
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mr: 1 }}>
            <Typography variant="body2">{dateLabel}</Typography>
            {windowLabel && <Chip size="small" label={windowLabel} />}
          </Stack>
          <Ring planned={plannedVsDone.planned} done={plannedVsDone.done} />
        </Stack>
      </Stack>

      <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
        <Chip
          clickable
          color={filters.kinds.clarity ? "primary" : "default"}
          onClick={() => filters.toggle("clarity")}
          label="Clarity"
        />
        <Chip
          clickable
          color={filters.kinds.production ? "primary" : "default"}
          onClick={() => filters.toggle("production")}
          label="Production"
        />
        <Chip
          clickable
          color={filters.kinds.review ? "primary" : "default"}
          onClick={() => filters.toggle("review")}
          label="Review"
        />
        <Chip
          clickable
          color={filters.kinds.anki ? "primary" : "default"}
          onClick={() => filters.toggle("anki")}
          label="Anki"
        />
      </Stack>

      {isLoading ? (
        <CircularProgress size={22} />
      ) : tasks.length === 0 ? (
        <Typography variant="body2">
          Nothing scheduled — add content or review backlog.
        </Typography>
      ) : (
        <Stack spacing={1}>
          {tasks.map((t) => (
            <Card key={t.id} variant="outlined">
              <CardContent>
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                >
                  <Stack spacing={0.5}>
                    <Typography variant="subtitle1">
                      {t.contentTitle || t.subjectName || "Task"}
                    </Typography>
                    <Stack direction="row" spacing={1}>
                      <Chip
                        size="small"
                        label={t.kind + (t.subtype ? `:${t.subtype}` : "")}
                      />
                      {t.subjectName && (
                        <Chip size="small" label={t.subjectName} />
                      )}
                      {t.durationMin != null && (
                        <Chip size="small" label={`${t.durationMin} min`} />
                      )}
                      {t.priority && (
                        <Chip
                          size="small"
                          color={
                            t.priority === "High"
                              ? "error"
                              : t.priority === "Medium"
                                ? "warning"
                                : "default"
                          }
                          label={t.priority}
                        />
                      )}
                    </Stack>
                  </Stack>
                  <Stack direction="row" spacing={1}>
                    <Button
                      size="small"
                      variant="contained"
                      onClick={() => onStart(t.id)}
                      disabled={t.status !== "Todo"}
                    >
                      Start
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => onComplete(t.id)}
                      disabled={t.status === "Done"}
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
