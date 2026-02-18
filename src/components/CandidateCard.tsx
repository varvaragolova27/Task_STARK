import { type Candidate } from "../models/candidate";
import "./Card.css";

export default function CandidateCard({ candidate }: { candidate: Candidate }) {
  return (
    <div className="card">
      <strong>{candidate.name}</strong>
      <div>{candidate.preferredType}</div>
      <div>Skills: {candidate.skills.join(", ")}</div>
      <div>Location: {candidate.location}</div>
    </div>
  );
}