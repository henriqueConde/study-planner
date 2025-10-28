"use client";
import {
  Box,
  Stack,
  Typography,
  Chip,
  Card,
  CardContent,
  Button,
} from "@mui/material";

export function ReviewsCalendarView({
  month,
  grid,
  actions,
  isDayActive,
}: {
  month: string;
  grid: Array<
    Array<{
      date: string;
      summary?: {
        step1: number;
        step2: number;
        step7: number;
        step14: number;
        step28: number;
        overdue: boolean;
        totalMin: number;
      };
    }>
  >;
  actions: {
    prev: () => void;
    next: () => void;
    today: () => void;
    openDay: (date: string) => void;
  };
  isDayActive: (date: string) => boolean;
}) {
  return (
    <Box>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ mb: 2 }}
      >
        <Typography variant="h6">{month}</Typography>
        <Stack direction="row" spacing={1}>
          <Button size="small" onClick={actions.prev}>
            Prev
          </Button>
          <Button size="small" onClick={actions.today}>
            Today
          </Button>
          <Button size="small" onClick={actions.next}>
            Next
          </Button>
        </Stack>
      </Stack>
      <Stack spacing={1}>
        {grid.map((week, wi) => (
          <Stack key={wi} direction="row" spacing={1}>
            {week.map((d) => (
              <Card
                key={d.date}
                sx={{
                  flex: 1,
                  minHeight: 100,
                  opacity: isDayActive(d.date) ? 1 : 0.5,
                  cursor: isDayActive(d.date) ? "pointer" : "default",
                }}
                onClick={() => {
                  if (isDayActive(d.date)) actions.openDay(d.date);
                }}
              >
                <CardContent>
                  <Typography variant="caption">{d.date.slice(-2)}</Typography>
                  <Stack
                    direction="row"
                    spacing={0.5}
                    sx={{ mt: 1, flexWrap: "wrap" }}
                  >
                    {d.summary && d.summary.step1 > 0 && (
                      <Chip size="small" label={`D+1 ${d.summary.step1}`} />
                    )}
                    {d.summary && d.summary.step2 > 0 && (
                      <Chip size="small" label={`D+2 ${d.summary.step2}`} />
                    )}
                    {d.summary && d.summary.step7 > 0 && (
                      <Chip size="small" label={`D+7 ${d.summary.step7}`} />
                    )}
                    {d.summary && d.summary.step14 > 0 && (
                      <Chip size="small" label={`D+14 ${d.summary.step14}`} />
                    )}
                    {d.summary && d.summary.step28 > 0 && (
                      <Chip size="small" label={`D+28 ${d.summary.step28}`} />
                    )}
                  </Stack>
                  {d.summary && d.summary.overdue && (
                    <Chip
                      size="small"
                      color="error"
                      label="Overdue"
                      sx={{ mt: 1 }}
                    />
                  )}
                  {d.summary && d.summary.totalMin > 0 && (
                    <Typography
                      variant="caption"
                      sx={{ mt: 0.5, display: "block" }}
                    >
                      {d.summary.totalMin} min
                    </Typography>
                  )}
                </CardContent>
              </Card>
            ))}
          </Stack>
        ))}
      </Stack>
    </Box>
  );
}
