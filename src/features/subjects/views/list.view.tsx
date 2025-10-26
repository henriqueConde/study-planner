import {
  Button,
  Card,
  CardContent,
  CircularProgress,
  Container,
  Stack,
  Typography,
} from "@mui/material";

type SubjectsListViewProps = {
  data: Array<{ id: string; name: string }> | undefined;
  isLoading: boolean;
  error: unknown;
  goHome: () => void;
  openSubject: (id: string) => void;
};

export function SubjectsListView({
  data,
  isLoading,
  error,
  goHome,
  openSubject,
}: SubjectsListViewProps) {
  return (
    <Container sx={{ py: 4 }}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 2 }}
      >
        <Typography variant="h5">Subjects</Typography>
        <Button variant="outlined" onClick={goHome}>
          Back to Home
        </Button>
      </Stack>
      {isLoading ? (
        <CircularProgress />
      ) : error ? (
        <Typography color="error">Failed to load</Typography>
      ) : !data || data.length === 0 ? (
        <Typography>No subjects yet.</Typography>
      ) : (
        <Stack direction="row" spacing={2} flexWrap="wrap">
          {data.map((s) => (
            <Card key={s.id} sx={{ minWidth: 260 }}>
              <CardContent>
                <Typography variant="subtitle1">{s.name}</Typography>
                <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                  <Button
                    size="small"
                    variant="contained"
                    onClick={() => openSubject(s.id)}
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
