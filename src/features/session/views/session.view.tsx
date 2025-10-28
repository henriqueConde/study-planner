"use client";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import type { SessionViewProps } from "../hooks/useSession";

export function SessionView(props: SessionViewProps) {
  const { isLoading, header, durationMin, timer, artifacts, limiter, actions } =
    props;
  if (isLoading || !header)
    return (
      <Box sx={{ p: 3 }}>
        <Typography>Loading session…</Typography>
      </Box>
    );

  const mm = Math.floor(timer.secondsLeft / 60);
  const ss = (timer.secondsLeft % 60).toString().padStart(2, "0");

  return (
    <Box sx={{ p: 3 }}>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ mb: 2 }}
      >
        <Stack direction="row" spacing={1} alignItems="center">
          {header.subjectName && (
            <Chip size="small" label={header.subjectName} />
          )}
          <Typography variant="h6">
            {header.contentTitle ?? "Session"}
          </Typography>
        </Stack>
        <Stack direction="row" spacing={1} alignItems="center">
          <Chip
            size="small"
            label={header.kind + (header.subtype ? `:${header.subtype}` : "")}
          />
          <Chip size="small" label={`${durationMin} min`} />
        </Stack>
      </Stack>

      <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
        <Card sx={{ flex: 2 }} variant="outlined">
          <CardContent>
            <Typography variant="subtitle1" sx={{ mb: 1 }}>
              Instructions
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              {header.kind === "Clarity" &&
                "Focus on understanding. Summarize key rules in your own words."}
              {header.kind === "Production" &&
                header.subtype === "Shadowing" &&
                "Record yourself shadowing. Aim for almost-perfect, avoid infinite repeats."}
              {header.kind === "Production" &&
                header.subtype === "Writing" &&
                "Write a concise summary or 5-10 original sentences."}
              {header.kind === "Production" &&
                header.subtype === "Drills" &&
                "Do quick drills; mark done when completed."}
              {header.kind === "Review" &&
                "Produce a quick verification (text or audio) before completing."}
            </Typography>

            <Divider sx={{ my: 2 }} />

            {header.subtype === "Shadowing" || header.kind === "Review" ? (
              <Stack spacing={1}>
                <Typography variant="subtitle2">Audio</Typography>
                <Stack direction="row" spacing={1}>
                  <Button
                    size="small"
                    variant="contained"
                    onClick={artifacts.audio.start}
                    disabled={artifacts.audio.isRecording}
                  >
                    Record
                  </Button>
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={artifacts.audio.stop}
                    disabled={!artifacts.audio.isRecording}
                  >
                    Stop
                  </Button>
                  <Button
                    size="small"
                    onClick={() => {
                      artifacts.audio.reset();
                      limiter.bump();
                    }}
                  >
                    Reset
                  </Button>
                </Stack>
                {artifacts.audio.blob && (
                  <audio
                    controls
                    src={URL.createObjectURL(artifacts.audio.blob)}
                  />
                )}
              </Stack>
            ) : null}

            {header.subtype === "Writing" ||
            header.kind === "Clarity" ||
            header.kind === "Review" ? (
              <Stack spacing={1} sx={{ mt: 2 }}>
                <Typography variant="subtitle2">Notes</Typography>
                <TextField
                  multiline
                  minRows={4}
                  value={artifacts.text.value}
                  onChange={(e) => artifacts.text.set(e.target.value)}
                  placeholder="Type your notes or verification here"
                />
              </Stack>
            ) : null}

            {header.subtype === "Drills" ? (
              <Stack spacing={1} sx={{ mt: 2 }}>
                <Typography variant="subtitle2">Drills</Typography>
                <Button
                  size="small"
                  variant={artifacts.drills.done ? "contained" : "outlined"}
                  onClick={artifacts.drills.toggle}
                >
                  {artifacts.drills.done ? "Marked done" : "Mark done"}
                </Button>
              </Stack>
            ) : null}

            {limiter.count >= 3 && (
              <Typography color="warning.main" sx={{ mt: 2 }}>
                You’ve repeated this step several times. Aim for “almost
                perfect”, then move on.
              </Typography>
            )}
          </CardContent>
        </Card>

        <Card sx={{ flex: 1 }} variant="outlined">
          <CardContent>
            <Typography variant="subtitle1">Timer</Typography>
            <Typography variant="h4" sx={{ my: 1 }}>
              {mm}:{ss}
            </Typography>
            <Stack direction="row" spacing={1}>
              {!timer.isRunning ? (
                <Button size="small" variant="contained" onClick={timer.start}>
                  Start
                </Button>
              ) : (
                <Button size="small" variant="outlined" onClick={timer.pause}>
                  Pause
                </Button>
              )}
              <Button size="small" onClick={() => timer.reset(durationMin)}>
                Reset
              </Button>
            </Stack>
            <Divider sx={{ my: 2 }} />
            <Stack direction="row" spacing={1}>
              <Button variant="outlined" onClick={actions.cancel}>
                Back
              </Button>
              <Button variant="contained" onClick={actions.start}>
                Begin
              </Button>
              <Button
                variant="contained"
                color="success"
                onClick={actions.complete}
              >
                Complete
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </Box>
  );
}
