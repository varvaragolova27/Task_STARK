import { useState } from "react";
import { jobs } from "../data/jobs";
import { candidates } from "../data/candidates";
import { getMatches } from "../features/matching/matchCandidates";
import CandidateCard from "./CandidateCard";
import JobCard from "./JobCard";
import { Link } from "react-router-dom";

export default function MatchesSection() {
  const newestJob = [...jobs].sort(
    (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))[0];

  const matches = getMatches(newestJob, candidates);

  const [page, setPage] = useState(0);
  const pageSize = 3;

  const totalPages = Math.ceil(matches.length / pageSize);

  const visibleCandidates = matches.slice(
    page * pageSize,
    (page + 1) * pageSize
  );

  function prevPage() {
    setPage(p => Math.max(0, p - 1));
  }

  function nextPage() {
    setPage(p => Math.min(totalPages - 1, p + 1));
  }

  return (
    <section>
      <h2>Ihre Matches</h2>

      <div style={{ display: "flex", gap: "24px", alignItems: "stretch", height: "600px"}}>

        {/* Job Card */}
        <div style={{ width: "320px", display: "flex", flexDirection: "column", height: "100%"}}>
          
          <Link to={`/matches/${newestJob.id}`} style={{color: "#000000"}}>
            <JobCard job={newestJob} matches={matches.length} />
          </Link>
        </div>

        {/* Candidate matches */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, height: "100%"}}>

          <div style={{display: "flex", flexDirection: "column", gap: "16px", height: "300px", flex: 1}}>

            {visibleCandidates.map(m => (
              <CandidateCard key={m.candidate.id} candidate={m.candidate}/>
            ))}
          </div>

          <div style={{ marginTop: "16px", display: "flex", justifyContent: "center", gap: "16px"}}>
            <button onClick={prevPage} disabled={page === 0}>
              ◀
            </button>

            <button onClick={nextPage} disabled={page === totalPages - 1} >
              ▶
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
