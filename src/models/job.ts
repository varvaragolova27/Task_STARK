export interface Job {
  id: string;
  title: string;
  type: "Ausbildung" | "Beruf";
  description: string;
  requiredSkills: string[];
  location: string;
  createdAt: string;
}