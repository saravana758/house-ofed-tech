import { connectDB } from "@/lib/db";
import ProjectModel from "@/lib/models/Project";
import { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();
    const projects = await ProjectModel.find({}).sort({ updatedAt: -1 }).lean();

    const data = projects.map((p) => ({
      id: p._id.toString(),
      name: p.name,
      description: p.description,
      status: p.status,
      progress: p.progress,
      tasksTotal: p.tasksTotal,
      tasksDone: p.tasksDone,
      dueDate: (p.dueDate as Date).toISOString(),
      team: p.team,
      gradient: p.gradient,
      tag: p.tag,
      tagColor: p.tagColor,
    }));

    return Response.json({ success: true, data }, { status: 200 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch projects";
    return Response.json({ success: false, message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();

    // Ensure dueDate is a Date object if provided as string
    if (body.dueDate && typeof body.dueDate === "string") {
      body.dueDate = new Date(body.dueDate);
    }

    const project = await ProjectModel.create(body);

    return Response.json(
      {
        success: true,
        data: {
          id: project._id.toString(),
          ...body,
          dueDate: project.dueDate.toISOString(),
        },
      },
      { status: 201 }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to add project";
    return Response.json({ success: false, message }, { status: 500 });
  }
}
