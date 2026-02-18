import type { Candidate } from "../../models/candidate";
import { type Job } from "../../models/job";

function scoreCandidate(job: Job, candidate: Candidate) {
  let score = 0;

  const matchingSkills = candidate.skills.filter(s =>
    job.requiredSkills.includes(s)
  );

  score += matchingSkills.length * 20;

  if (candidate.preferredType === job.type) {
    score += 10;
  }

  if (candidate.location === job.location) {
    score += 5;
  }

  return score;
}

export function getMatches(job: Job, candidates: Candidate[]) {
  return candidates
    .map(c => ({
      candidate: c,
      score: scoreCandidate(job, c)
    }))
    .filter(m => m.score > 20)
    .sort((a, b) => b.score - a.score);
}