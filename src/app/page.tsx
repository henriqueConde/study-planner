"use client";
import { useUser } from "@clerk/nextjs";
import Image from "next/image";
import { redirect } from "next/navigation";
import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  List,
  ListItem,
  ListItemText,
  Chip,
  Link,
} from "@mui/material";

export default function Home() {
  const { user } = useUser();
  if (!user) {
    redirect("/sign-in");
  }
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        p: { xs: 2, sm: 5 },
        gap: 4,
      }}
    >
      <Container
        maxWidth="md"
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Stack spacing={4} alignItems="center" sx={{ width: "100%" }}>
          <Image
            src="/next.svg"
            alt="Next.js logo"
            width={180}
            height={38}
            priority
            style={{ filter: "invert(0)" }}
          />

          <List sx={{ textAlign: { xs: "center", sm: "left" } }}>
            <ListItem
              sx={{
                flexDirection: "column",
                alignItems: "flex-start",
                p: 0,
                mb: 1,
              }}
            >
              <ListItemText
                primary={
                  <Typography variant="body2" component="span">
                    Get started by editing{" "}
                    <Chip
                      label="src/app/page.tsx"
                      size="small"
                      sx={{
                        fontFamily: "monospace",
                        fontWeight: 600,
                        backgroundColor: "rgba(0,0,0,0.05)",
                        "& .MuiChip-label": {
                          px: 1,
                        },
                      }}
                    />
                    .
                  </Typography>
                }
              />
            </ListItem>
            <ListItem sx={{ p: 0 }}>
              <ListItemText
                primary={
                  <Typography variant="body2">
                    Save and see your changes instantly.
                  </Typography>
                }
              />
            </ListItem>
          </List>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            alignItems="center"
            sx={{ width: "100%", justifyContent: "center" }}
          >
            <Button
              variant="contained"
              href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
              startIcon={
                <Image
                  src="/vercel.svg"
                  alt="Vercel logomark"
                  width={20}
                  height={20}
                  style={{ filter: "invert(0)" }}
                />
              }
              sx={{
                borderRadius: 6,
                px: 3,
                py: 1.5,
                minWidth: { sm: 120 },
              }}
            >
              Deploy now
            </Button>
            <Button
              variant="outlined"
              href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                borderRadius: 6,
                px: 3,
                py: 1.5,
                minWidth: { sm: 176 },
              }}
            >
              Read our docs
            </Button>
          </Stack>
        </Stack>
      </Container>

      <Box
        component="footer"
        sx={{
          display: "flex",
          gap: 3,
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
          mt: "auto",
        }}
      >
        <Link
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            textDecoration: "none",
            "&:hover": {
              textDecoration: "underline",
            },
          }}
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          <Typography variant="body2">Learn</Typography>
        </Link>
        <Link
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            textDecoration: "none",
            "&:hover": {
              textDecoration: "underline",
            },
          }}
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          <Typography variant="body2">Examples</Typography>
        </Link>
        <Link
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            textDecoration: "none",
            "&:hover": {
              textDecoration: "underline",
            },
          }}
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          <Typography variant="body2">Go to nextjs.org →</Typography>
        </Link>
      </Box>
    </Box>
  );
}
