import React from "react";
import {
  AppBar,
  Box,
  Button,
  CircularProgress,
  Container,
  Stack,
  TextField,
  Toolbar,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Card,
  CardContent,
  Chip,
} from "@mui/material";
import { Subject } from "@/services/subjects/dto";

type HomeViewProps = {
  subjects?: Subject[];
  nav: {
    goToSubjects: () => void;
    openSubject: (id: string) => void;
  };
  subjectCreation: {
    open: boolean;
    saving: boolean;
    subjectName: string;
    subjectColor: string;
    setOpen: (v: boolean) => void;
    setSubjectName: (v: string) => void;
    setSubjectColor: (v: string) => void;
    create: () => Promise<void>;
  };
};

export function HomeView({ subjects, nav, subjectCreation }: HomeViewProps) {
  return (
    <Box sx={{ minHeight: "100vh" }}>
      <AppBar position="static" color="transparent" elevation={0}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography variant="h6">Study Planner</Typography>
          <Stack direction="row" spacing={2}>
            <Button onClick={nav.goToSubjects}>Subjects</Button>
          </Stack>
        </Toolbar>
      </AppBar>

      <Container sx={{ py: 4 }}>
        <Stack spacing={3}>
          <Typography variant="h5">Welcome back</Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Button
              variant="contained"
              onClick={() => subjectCreation.setOpen(true)}
            >
              Create Subject
            </Button>
            <Button variant="outlined" onClick={nav.goToSubjects}>
              Go to Subjects
            </Button>
            <Button variant="outlined" disabled>
              Create Content (pick a Subject)
            </Button>
          </Stack>

          <Typography variant="subtitle1">Your Subjects</Typography>
          {!subjects ? (
            <CircularProgress size={20} />
          ) : subjects.length === 0 ? (
            <Typography variant="body2">
              No subjects yet. Create one to start.
            </Typography>
          ) : (
            <Stack direction="row" spacing={2} flexWrap="wrap">
              {subjects.map((s) => (
                <Card key={s.id} sx={{ minWidth: 260 }}>
                  <CardContent>
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Typography variant="subtitle1">{s.name}</Typography>
                      {s.color && <Chip size="small" label={s.color} />}
                    </Stack>
                    <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                      <Button
                        size="small"
                        variant="contained"
                        onClick={() => nav.openSubject(s.id)}
                      >
                        Open
                      </Button>
                    </Stack>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          )}
        </Stack>
      </Container>

      <Dialog
        open={subjectCreation.open}
        onClose={() => subjectCreation.setOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>New Subject</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Name"
              value={subjectCreation.subjectName}
              onChange={(e) => subjectCreation.setSubjectName(e.target.value)}
              fullWidth
            />
            <TextField
              label="Color (optional)"
              value={subjectCreation.subjectColor}
              onChange={(e) => subjectCreation.setSubjectColor(e.target.value)}
              fullWidth
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => subjectCreation.setOpen(false)}>Cancel</Button>
          <Button
            onClick={subjectCreation.create}
            disabled={!subjectCreation.subjectName || subjectCreation.saving}
          >
            {subjectCreation.saving ? <CircularProgress size={20} /> : "Create"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
