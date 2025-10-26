"use client";
import { useParams } from "next/navigation";
import { useContent } from "@/services/contents/queries";
import { useCompleteTask, useStartTask } from "@/services/tasks/queries";
import {
  Box,
  Chip,
  CircularProgress,
  Stack,
  Step,
  StepLabel,
  Stepper,
  Typography,
  Button,
  Card,
  CardContent,
} from "@mui/material";

export default function ContentPage() {
  const params = useParams();
  const id = String(params?.id ?? "");
  const { data, isLoading, error } = useContent(id);
  const startTaskMutation = useStartTask(id);
  const completeTaskMutation = useCompleteTask(id);

  if (isLoading)
    return (
      <Box sx={{ p: 3 }}>
        <CircularProgress />
      </Box>
    );
  if (error || !data)
    return (
      <Box sx={{ p: 3 }}>
        <Typography color="error">Failed to load</Typography>
      </Box>
    );

  const clarityDone = (data.tasks.clarity?.[0]?.status ?? "Todo") === "Done";

  const steps = ["Clarity", "Production", "Reviews"];
  const activeStep = clarityDone ? 1 : 0;

  const startTask = async (taskId: string) =>
    startTaskMutation.mutateAsync(taskId);
  const completeTask = async (taskId: string) =>
    completeTaskMutation.mutateAsync(taskId);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        {data.title}
      </Typography>

      <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 3 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Stack spacing={2}>
        {/* Clarity */}
        <Card variant="outlined">
          <CardContent>
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
            >
              <Typography variant="subtitle1">Clarity</Typography>
              <Chip
                label={data.tasks.clarity?.[0]?.status ?? "Todo"}
                size="small"
              />
            </Stack>
            <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
              <Button
                variant="contained"
                onClick={() => startTask(data.tasks.clarity?.[0]?.id)}
                disabled={!data.tasks.clarity?.[0]}
              >
                Start
              </Button>
              <Button
                variant="outlined"
                onClick={() => completeTask(data.tasks.clarity?.[0]?.id)}
                disabled={!data.tasks.clarity?.[0]}
              >
                Mark as done
              </Button>
            </Stack>
          </CardContent>
        </Card>

        {/* Production */}
        <Card variant="outlined">
          <CardContent>
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
            >
              <Typography variant="subtitle1">Production (3×)</Typography>
              <Chip
                label={clarityDone ? "Unlocked" : "Locked"}
                size="small"
                color={clarityDone ? "success" : "default"}
              />
            </Stack>
            <Stack spacing={1} sx={{ mt: 2 }}>
              {data.tasks.production.map(
                (t: {
                  id: string;
                  subtype: string;
                  durationMin: number;
                  status: string;
                }) => (
                  <Stack
                    key={t.id}
                    direction="row"
                    alignItems="center"
                    spacing={2}
                  >
                    <Chip label={t.subtype} size="small" />
                    <Chip label={`${t.durationMin} min`} size="small" />
                    <Chip label={t.status} size="small" />
                    <Button
                      variant="contained"
                      onClick={() => startTask(t.id)}
                      disabled={!clarityDone}
                    >
                      Start
                    </Button>
                    <Button
                      variant="outlined"
                      onClick={() => completeTask(t.id)}
                      disabled={!clarityDone}
                    >
                      Complete
                    </Button>
                  </Stack>
                ),
              )}
            </Stack>
          </CardContent>
        </Card>

        {/* Reviews (read-only for now) */}
        <Card variant="outlined">
          <CardContent>
            <Typography variant="subtitle1">Reviews</Typography>
            <Stack spacing={1} sx={{ mt: 2 }}>
              {data.tasks.review.map(
                (t: {
                  id: string;
                  meta?: { step?: number };
                  status: string;
                }) => (
                  <Stack
                    key={t.id}
                    direction="row"
                    alignItems="center"
                    spacing={2}
                  >
                    <Chip label={`Step ${t.meta?.step ?? "?"}`} size="small" />
                    <Chip label={t.status} size="small" />
                    <Button
                      variant="contained"
                      onClick={() => startTask(t.id)}
                      disabled={!clarityDone}
                    >
                      Start
                    </Button>
                    <Button
                      variant="outlined"
                      onClick={() => completeTask(t.id)}
                      disabled={!clarityDone}
                    >
                      Complete
                    </Button>
                  </Stack>
                ),
              )}
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </Box>
  );
}
