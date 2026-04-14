export type MemberStatus = "online" | "away" | "offline";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  avatar: string;
  gradient: string;
  status: MemberStatus;
  tasksCompleted: number;
  tasksPending: number;
  department: string;
  roleIcon: string; // Storing icon name as string
  roleColor: string;
}

export type TeamMemberFormData = Omit<TeamMember, "id">;
