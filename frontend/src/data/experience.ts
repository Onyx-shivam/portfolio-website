export interface TimelineEntry {
  title: string;
  organisation: string;
  tag: string;
  period?: string;
  points: string[];
}

// Details below come from your resume. Add more only after they are verified.
export const experience: TimelineEntry[] = [
  {
    title: "Web Development Intern",
    organisation: "Microspectra Pvt. Ltd.",
    tag: "Internship",
    period: "Apr 2024 – Jun 2024",
    points: [
      "Assisted in developing and testing web applications.",
      "Collaborated with team members to deliver modules on time.",
      "Debugged and optimized applications for better performance.",
    ],
  },
  {
    title: "Technical Head",
    organisation: "Dev IT Committee",
    tag: "Leadership",
    points: ["Handled technical coordination and leadership responsibilities for the committee."],
  },
  {
    title: "Award for innovation and quality in project development",
    organisation: "Spark 2025 Conference",
    tag: "Achievement",
    points: [],
  },
];




 //   first change  
// export interface TimelineEntry {
//   title: string;
//   organisation: string;
//   tag: string;
//   points: string[];
// }

// // Add responsibilities here only after they are verified. Do not add dates you are unsure of.
// export const experience: TimelineEntry[] = [
//   {
//     title: "Intern",
//     organisation: "Microspectra Pvt. Ltd.",
//     tag: "Internship",
//     points: ["Worked on developing a healthcare application."],
//   },
//   {
//     title: "Technical Head",
//     organisation: "Dev IT Committee",
//     tag: "Leadership",
//     points: ["Handled technical coordination and leadership responsibilities for the committee."],
//   },
// ];
