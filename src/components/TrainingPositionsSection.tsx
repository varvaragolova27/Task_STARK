import { useState } from "react";
import { jobs } from "../data/jobs";
import JobCard from "./JobCard";

export default function TrainingPositionsSection() {
  const [showAll, setShowAll] = useState(false);

  const trainingJobs = jobs
    .filter(j => j.type === "Ausbildung") 
    .sort(
      (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)
    );

  const visibleJobs = showAll ? trainingJobs : trainingJobs.slice(0, 3);

  return (
    <section>
      <h2>Ausbildungsstellen</h2>

      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap"}}>
        {visibleJobs.map(job => (
          <div key={job.id} style={{ flex: "0 0 calc(33.333% - 16px)"}}>
            <JobCard job={job} />
          </div>
        ))}
      </div>

      {trainingJobs.length > 3 && (
        <div style={{ marginTop: "16px", textAlign: "center" }}>
          <button onClick={() => setShowAll(prev => !prev)}>
            {showAll ? "Weniger anzeigen" : "Alle anzeigen"}
          </button>
        </div>
      )}
    </section>
  );
}
