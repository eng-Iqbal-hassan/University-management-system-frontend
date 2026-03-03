export type MockSubject = {
  id: string;
  courseCode: string;
  name: string;
  department: string;
  description: string;
};

export const mockSubjects: MockSubject[] = [
  {
    id: "1",
    courseCode: "CS101",
    name: "Introduction to Computer Science",
    department: "Computer Science",
    description:
      "Foundational course covering algorithms, programming basics, and computational thinking.",
  },
  {
    id: "2",
    courseCode: "BUS201",
    name: "Principles of Marketing",
    department: "Business Administration",
    description:
      "Introduces core marketing concepts including market research, branding, and customer strategy.",
  },
  {
    id: "3",
    courseCode: "BIO110",
    name: "General Biology",
    department: "Biological Sciences",
    description:
      "Overview of cell biology, genetics, and ecology with emphasis on scientific inquiry.",
  },
];
