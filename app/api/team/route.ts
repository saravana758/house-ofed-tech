import { connectDB } from "@/lib/db";
import TeamMemberModel from "@/lib/models/TeamMember";
import { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();
    const members = await TeamMemberModel.find({}).sort({ updatedAt: -1 }).lean();

    const data = members.map((m) => ({
      id: m._id.toString(),
      name: m.name,
      role: m.role,
      email: m.email,
      avatar: m.avatar,
      gradient: m.gradient,
      status: m.status,
      tasksCompleted: m.tasksCompleted,
      tasksPending: m.tasksPending,
      department: m.department,
      roleIcon: m.roleIcon,
      roleColor: m.roleColor,
    }));

    return Response.json({ success: true, data }, { status: 200 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch team members";
    return Response.json({ success: false, message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();

    const member = await TeamMemberModel.create(body);

    return Response.json(
      {
        success: true,
        data: {
          id: member._id.toString(),
          ...body,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to add team member";
    return Response.json({ success: false, message }, { status: 500 });
  }
}
