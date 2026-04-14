import { connectDB } from "@/lib/db";
import TeamMemberModel from "@/lib/models/TeamMember";
import ProjectModel from "@/lib/models/Project";

export async function GET() {
  try {
    await connectDB();

    // 1. Seed Team Members
    const members = [
      {
        name: "John Doe",
        role: "Admin",
        email: "john@example.com",
        avatar: "JD",
        gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)",
        status: "online",
        tasksCompleted: 34,
        tasksPending: 5,
        department: "Engineering",
        roleIcon: "Crown",
        roleColor: "#f59e0b",
      },
      {
        name: "Sarah Kim",
        role: "Designer",
        email: "sarah@example.com",
        avatar: "SK",
        gradient: "linear-gradient(135deg, #ec4899, #f43f5e)",
        status: "online",
        tasksCompleted: 28,
        tasksPending: 3,
        department: "Design",
        roleIcon: "Star",
        roleColor: "#ec4899",
      },
      {
        name: "Alex Turner",
        role: "Developer",
        email: "alex@example.com",
        avatar: "AT",
        gradient: "linear-gradient(135deg, #10b981, #059669)",
        status: "away",
        tasksCompleted: 41,
        tasksPending: 8,
        department: "Engineering",
        roleIcon: "Shield",
        roleColor: "#10b981",
      },
      {
        name: "Priya Sharma",
        role: "Product Manager",
        email: "priya@example.com",
        avatar: "PS",
        gradient: "linear-gradient(135deg, #f59e0b, #d97706)",
        status: "offline",
        tasksCompleted: 19,
        tasksPending: 12,
        department: "Product",
        roleIcon: "User",
        roleColor: "#f59e0b",
      },
    ];

    await TeamMemberModel.deleteMany({});
    await TeamMemberModel.insertMany(members);

    // 2. Seed Projects
    const projects = [
      {
        name: "TaskFlow Dashboard",
        description: "A modern task management dashboard built with Next.js 16, TypeScript, and Tailwind CSS.",
        status: "active",
        progress: 72,
        tasksTotal: 24,
        tasksDone: 17,
        dueDate: new Date("2026-05-01"),
        team: ["JD", "SK", "AT"],
        gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)",
        tag: "Development",
        tagColor: "#6366f1",
      },
      {
        name: "Brand Redesign",
        description: "Complete overhaul of brand identity including logo, typography, and color palette.",
        status: "active",
        progress: 45,
        tasksTotal: 18,
        tasksDone: 8,
        dueDate: new Date("2026-04-30"),
        team: ["SK", "PS"],
        gradient: "linear-gradient(135deg, #ec4899, #f43f5e)",
        tag: "Design",
        tagColor: "#ec4899",
      },
      {
        name: "API Integration",
        description: "Connect existing services through a unified REST API layer with full documentation.",
        status: "paused",
        progress: 30,
        tasksTotal: 12,
        tasksDone: 4,
        dueDate: new Date("2026-06-15"),
        team: ["AT", "JD"],
        gradient: "linear-gradient(135deg, #10b981, #059669)",
        tag: "Backend",
        tagColor: "#10b981",
      },
    ];

    await ProjectModel.deleteMany({});
    await ProjectModel.insertMany(projects);

    return Response.json({ success: true, message: "Database seeded successfully!" });
  } catch (error) {
    return Response.json({ success: false, error: (error as Error).message });
  }
}
