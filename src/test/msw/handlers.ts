import { http, HttpResponse } from "msw";

export const handlers = [
  http.get("/api/tasks/:id", ({ params }: { params: { id: string } }) => {
    const id = String(params.id);
    return HttpResponse.json({
      id,
      kind: "Production",
      subtype: "Shadowing",
      status: "Doing",
      dueAt: new Date().toISOString(),
      durationMin: 10,
      contentId: "c1",
      subjectName: "Lang",
      contentTitle: "Lesson 1",
    });
  }),
  http.get("/api/subjects", () => {
    return HttpResponse.json([
      { id: "s1", name: "Math" },
      { id: "s2", name: "Physics" },
    ]);
  }),
  http.get("/api/contents/:id", ({ params }: { params: { id: string } }) => {
    const id = String(params.id);
    return HttpResponse.json({
      id,
      title: `Content ${id}`,
      estConsumeMin: 30,
      state: "Active",
      tasks: {
        clarity: [
          { id: "t-clarity", kind: "Clarity", status: "Todo", durationMin: 10 },
        ],
        production: [
          {
            id: "t-prod-1",
            kind: "Production",
            subtype: "Writing",
            status: "Todo",
            durationMin: 20,
          },
          {
            id: "t-prod-2",
            kind: "Production",
            subtype: "Drills",
            status: "Todo",
            durationMin: 20,
          },
          {
            id: "t-prod-3",
            kind: "Production",
            subtype: "Shadowing",
            status: "Todo",
            durationMin: 20,
          },
        ],
        review: [
          {
            id: "t-rev-1",
            kind: "Review",
            status: "Todo",
            durationMin: 5,
            meta: { step: 1 },
          },
        ],
      },
      reviewPlans: [],
    });
  }),
  http.post("/api/tasks/:id/start", () => HttpResponse.json({ ok: true })),
  http.post("/api/tasks/:id/complete", () => HttpResponse.json({ ok: true })),
  http.post("/api/tasks/:id/artifacts", async () =>
    HttpResponse.json({ id: "a1", url: "/uploads/audio/a1.webm" }),
  ),
  http.delete("/api/artifacts/:id", () => HttpResponse.json({ ok: true })),
];
