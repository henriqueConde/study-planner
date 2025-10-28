export type StudyWindow = { start: string; end: string };
export type Settings = {
  userId: string;
  timezone: string;
  studyWindows: StudyWindow[];
};
