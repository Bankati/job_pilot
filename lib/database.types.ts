export type JobStatus = "saved" | "applied" | "interviewing" | "offer" | "rejected";
export type JobSource = "manual" | "agent";
export type AgentRunStatus = "pending" | "running" | "completed" | "failed";
export type AgentRunType = "job_search" | "company_research" | "resume_tailor";
export type LogLevel = "info" | "warning" | "error";

export interface Profile {
  id: string;
  user_id: string;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface AgentRun {
  id: string;
  user_id: string;
  type: AgentRunType;
  status: AgentRunStatus;
  input: Record<string, unknown> | null;
  output: Record<string, unknown> | null;
  error: string | null;
  started_at: string | null;
  completed_at: string | null;
  created_at: string;
}

export interface Job {
  id: string;
  user_id: string;
  agent_run_id: string | null;
  title: string;
  company: string;
  url: string | null;
  description: string | null;
  source: JobSource;
  status: JobStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface AgentLog {
  id: string;
  run_id: string;
  user_id: string;
  level: LogLevel;
  message: string;
  metadata: Record<string, unknown> | null;
  created_at: string;
}

export interface Resume {
  id: string;
  user_id: string;
  name: string;
  storage_key: string;
  url: string;
  is_active: boolean;
  created_at: string;
}
