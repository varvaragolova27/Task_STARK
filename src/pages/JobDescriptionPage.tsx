import { useParams } from "react-router-dom";
import { jobs } from "../data/jobs";
import { candidates } from "../data/candidates";
import { getMatches } from "../features/matching/matchCandidates";
import CandidateCard from "../components/CandidateCard";
import "./JobDescriptionPage.css";

export default function JobDescriptionPage() {
  const { jobId } = useParams();
  const job = jobs.find(j => j.id === jobId)!;

  const matches = getMatches(job, candidates);

  return (
    <div className="job-page">

      <h1 className="job-title">{job.title}</h1>

      <div className="job-meta">
        <p><strong>Category:</strong> {job.type}</p>
        <p><strong>Location:</strong> {job.location}</p>
        <p><strong>Required Skills:</strong> {job.requiredSkills.join(", ")}</p>
      </div>

      <h2 className="matches-title">
        Matching Candidates ({matches.length})
      </h2>

      <div className="candidates-list">
        {matches.map(m => (
          <CandidateCard
            key={m.candidate.id}
            candidate={m.candidate}
          />
        ))}
      </div>

    </div>
  );
}
