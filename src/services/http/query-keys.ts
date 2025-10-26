export const SUBJECTS = {
  all: ["subjects"] as const,
  byId: (id: string) => ["subjects", id] as const,
};

export const CONTENTS = {
  byId: (id: string) => ["contents", id] as const,
};

export const TASKS = {
  byId: (id: string) => ["tasks", id] as const,
};
