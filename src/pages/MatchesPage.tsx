import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { jobs } from "../data/jobs";
import { candidates } from "../data/candidates";
import { getMatches } from "../features/matching/matchCandidates";
import CandidateCard from "../components/CandidateCard";
import JobCard from "../components/JobCard";
import "./MatchesPage.css";

export default function MatchesPage() {
  const { jobId } = useParams();
  const [selectedJobId, setSelectedJobId] = useState<string | null>(jobId || (jobs[0]?.id || null));

  useEffect(() => {
    if (jobId) {
      setSelectedJobId(jobId);
    }
  }, [jobId]);

  const selectedJob = jobs.find(j => j.id === selectedJobId) || null;
  const matches = selectedJob ? getMatches(selectedJob, candidates) : [];

  return (
    <div className="matches-page">
      <div className="column jobs-column">
        <h3>Jobs {jobs.length}</h3>
          {jobs.map(job => (
            <div key={job.id} onClick={() => setSelectedJobId(job.id)} 
              style={{ border: job.id === selectedJobId ? "2px solid #007bff" : "1px solid #ccc", borderRadius: "8px", marginBottom: "12px", cursor: "pointer"}}>
            <JobCard job={job} />
          </div>
        ))}
      </div>

      <div className="column candidates-column">
        <h3>
          {selectedJob ? `Candidates (${matches.length}) for ${selectedJob.title}` : "Select a job"}
        </h3>
        {matches.map(m => (
          <CandidateCard key={m.candidate.id} candidate={m.candidate} />
        ))}
      </div>

      <div className="column empty-column">
      </div>
    </div>
  );
}
