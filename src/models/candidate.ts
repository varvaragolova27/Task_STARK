export interface Candidate {
  id: string;
  name: string;
  age: number;
  skills: string[];
  description: string;
  preferredType: "Ausbildung" | "Beruf";
  location: string;
}