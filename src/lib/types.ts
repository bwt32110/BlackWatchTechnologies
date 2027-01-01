export type Profile = {
  id: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  company: string | null;
  role: "client" | "student" | "admin";
  created_at: string;
};

export type EnrollmentStatus =
  | "enrolled"
  | "in_progress"
  | "submitted"
  | "approved"
  | "completed"
  | "cancelled";

export type InternshipEnrollment = {
  id: string;
  user_id: string;
  track_slug: string;
  track_title: string;
  category?: string | null;
  duration_weeks: number;
  whatsapp_number?: string | null;
  degree?: string | null;
  graduation_year?: string | null;
  resume_filename?: string | null;
  alternate_track_slug?: string | null;
  status: EnrollmentStatus;
  linkedin_experience_added: boolean;
  selection_post_url: string | null;
  demo_video_post_url: string | null;
  project_repo_url: string | null;
  certificate_code: string | null;
  lor_code: string | null;
  admin_feedback: string | null;
  issued_at: string | null;
  verified_at?: string | null;
  project_title?: string | null;
  project_brief?: string | null;
  project_due?: string | null;
  brief_sent_at?: string | null;
  submitted_at?: string | null;
  resume_path?: string | null;
  created_at: string;
  updated_at: string;
  // joined, admin view only
  student_name?: string | null;
  student_email?: string | null;
  student_phone?: string | null;
  college?: string | null;
};

export type Project = {
  id: string;
  user_id: string;
  service: string;
  title: string;
  description: string;
  budget_range: string | null;
  status: string;
  quoted_price: string | null;
  admin_notes: string | null;
  client_rating?: number | null;
  client_feedback?: string | null;
  created_at: string;
  updated_at: string;
  // joined, admin view only
  contact_name?: string | null;
  contact_email?: string | null;
  contact_phone?: string | null;
  company?: string | null;
};
