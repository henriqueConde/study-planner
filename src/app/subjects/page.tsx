"use client";
import { useSubjects } from "@/services/subjects/queries";
import { useRouter } from "next/navigation";
import {
  Button,
  Card,
  CardContent,
  CircularProgress,
  Container,
  Stack,
  Typography,
} from "@mui/material";

export default function SubjectsIndex() {
  const router = useRouter();
  const { data, isLoading, error } = useSubjects();

  return (
    <Container sx={{ py: 4 }}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 2 }}
      >
        <Typography variant="h5">Subjects</Typography>
        <Button variant="outlined" onClick={() => router.push("/")}>
          Back to Home
        </Button>
      </Stack>
      {isLoading ? (
        <CircularProgress />
      ) : error ? (
        <Typography color="error">Failed to load</Typography>
      ) : data.length === 0 ? (
        <Typography>No subjects yet.</Typography>
      ) : (
        <Stack direction="row" spacing={2} flexWrap="wrap">
          {data.map((s: { id: string; name: string; color?: string }) => (
            <Card key={s.id} sx={{ minWidth: 260 }}>
              <CardContent>
                <Typography variant="subtitle1">{s.name}</Typography>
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
          ))}
        </Stack>
      )}
    </Container>
  );
}
