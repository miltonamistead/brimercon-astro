// Helpers for job stories (src/content/jobs). A story builds only when it is approved
// (draft: false) and is not a sample. Service and town slugs are checked here so a typo
// fails the build instead of shipping a broken page.
import { getCollection, type CollectionEntry } from "astro:content";
import { getService } from "@/data/services";
import { getTown } from "@/data/towns";

export type Job = CollectionEntry<"jobs">;

export const JOBS_BASE = "/recent-work/";

export function jobPath(job: Job): string {
  return `${JOBS_BASE}${job.id}/`;
}

export async function publishedJobs(): Promise<Job[]> {
  const all = await getCollection("jobs", (job) => !job.data.draft && !job.data.sample);
  for (const job of all) {
    if (!getService(job.data.service)) throw new Error(`Job ${job.id}: unknown service "${job.data.service}"`);
    if (!getTown(job.data.town)) throw new Error(`Job ${job.id}: unknown town "${job.data.town}"`);
  }
  return all.sort((a, b) => b.data.jobDate.getTime() - a.data.jobDate.getTime());
}

export function jobMonth(job: Job): string {
  return job.data.jobDate.toLocaleDateString("en-US", { timeZone: "UTC", year: "numeric", month: "long" });
}
