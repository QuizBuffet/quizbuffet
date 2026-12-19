// Teacher links (class quizzes, see "Teacher links" in CLAUDE.md): limits and choices shared by
// the builder on /teachers/ and the student page /class/.
export const CLASS = {
  MAX: 50,                                  // questions per link (the result code holds one bit each)
  DEFAULT: 20,                              // "Pick N at random" starts here
  TITLE_MAX: 60,
  NAME_MAX: 24,
  MINUTES: [0, 10, 15, 20, 30, 45, 60, 90], // time limit choices, 0 = none
  PAGE: 40,                                 // builder list rows shown per "Show more"
  SAVED_MAX: 30,                            // links remembered on the teacher's device
  RUNS_MAX: 20,                             // class runs remembered on a student's device
};
