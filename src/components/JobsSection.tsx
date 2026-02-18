import { useState } from "react";
import { jobs } from "../data/jobs";
import JobCard from "./JobCard";

export default function JobsSection() {
  const [showAll, setShowAll] = useState(false);

  const positions = jobs
    .filter(j => j.type === "Beruf") 
    .sort(
      (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)
    );

  const visibleJobs = showAll ? positions : positions.slice(0, 3);

  return (
    <section>
      <h2>Berufe</h2>

      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap"}}>
        {visibleJobs.map(job => (
          <div key={job.id} style={{flex: "0 0 calc(33.333% - 16px)"}}>
            <JobCard job={job} />
          </div>
        ))}
      </div>

      {positions.length > 3 && (
        <div style={{ marginTop: "16px", textAlign: "center" }}>
          <button onClick={() => setShowAll(prev => !prev)}>
            {showAll ? "Weniger anzeigen" : "Alle anzeigen"}
          </button>
        </div>
      )}
    </section>
  );
}
