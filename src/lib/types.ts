export type Profile = {
  id: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  company: string | null;
  role: "client" | "admin";
  created_at: string;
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
  created_at: string;
  updated_at: string;
  // joined, admin view only
  contact_name?: string | null;
  contact_email?: string | null;
  contact_phone?: string | null;
  company?: string | null;
};
