import { type Job } from "../models/job";
import { Link } from "react-router-dom";
import "./Card.css";

export default function JobCard({ job, matches }: { job: Job, matches?: number }) {
  return (
    <div className="card">
      <h5 style={{color: "#6f2da8"}}>{job.type}</h5>
      <h3>{job.title}</h3>

     <div className="skills">
        {job.requiredSkills.map(skill => (
          <span key={skill} className="skillTag">
            {skill}
          </span>
        ))}
      </div>

      <p>Location: {job.location}</p>

       <div className="buttonRow">
        <Link to={`/matches/${job.id}`}>
          <button className="primaryButton">
            {matches} Matches
          </button>
        </Link>

        <Link to={`/jobs/${job.id}`}>
          <button className="secondaryButton">
            Stellendetails
          </button>
        </Link>
      </div>
    </div>
  );
}