"use client";
import React from "react";
import { useUser } from "@clerk/nextjs";
import { redirect, useRouter } from "next/navigation";
import { useSubjects, useCreateSubject } from "@/services/subjects/queries";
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

export default function Home() {
  const { user } = useUser();
  const router = useRouter();
  if (!user) redirect("/sign-in");

  const { data: subjects } = useSubjects();
  // placeholder: later replace with recent contents endpoint

  const [openSubject, setOpenSubject] = React.useState(false);
  const [subjectName, setSubjectName] = React.useState("");
  const [subjectColor, setSubjectColor] = React.useState("");
  const [saving, setSaving] = React.useState(false);

  const createSubjectMutation = useCreateSubject();
  const createSubject = async () => {
    setSaving(true);
    try {
      await createSubjectMutation.mutateAsync({
        name: subjectName,
        color: subjectColor || undefined,
      });
      setOpenSubject(false);
      setSubjectName("");
      setSubjectColor("");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box sx={{ minHeight: "100vh" }}>
      <AppBar position="static" color="transparent" elevation={0}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography variant="h6">Study Planner</Typography>
          <Stack direction="row" spacing={2}>
            <Button onClick={() => router.push("/subjects")}>Subjects</Button>
          </Stack>
        </Toolbar>
      </AppBar>

      <Container sx={{ py: 4 }}>
        <Stack spacing={3}>
          <Typography variant="h5">Welcome back</Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Button variant="contained" onClick={() => setOpenSubject(true)}>
              Create Subject
            </Button>
            <Button variant="outlined" onClick={() => router.push("/subjects")}>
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
              {subjects.map(
                (s: { id: string; name: string; color?: string }) => (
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
                          onClick={() => router.push(`/subjects/${s.id}`)}
                        >
                          Open
                        </Button>
                      </Stack>
                    </CardContent>
                  </Card>
                ),
              )}
            </Stack>
          )}
        </Stack>
      </Container>

      <Dialog
        open={openSubject}
        onClose={() => setOpenSubject(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>New Subject</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Name"
              value={subjectName}
              onChange={(e) => setSubjectName(e.target.value)}
              fullWidth
            />
            <TextField
              label="Color (optional)"
              value={subjectColor}
              onChange={(e) => setSubjectColor(e.target.value)}
              fullWidth
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenSubject(false)}>Cancel</Button>
          <Button onClick={createSubject} disabled={!subjectName || saving}>
            {saving ? <CircularProgress size={20} /> : "Create"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
