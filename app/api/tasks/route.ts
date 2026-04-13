import { connectDB } from "@/lib/db";
import TaskModel from "@/lib/models/Task";
import { NextRequest } from "next/server";

// Force dynamic rendering – never cache this route
export const dynamic = "force-dynamic";

/** GET /api/tasks — return all tasks, newest first */
export async function GET() {
  try {
    await connectDB();
    const tasks = await TaskModel.find({}).sort({ createdAt: -1 }).lean();

    // Map _id → id for the frontend
    const data = tasks.map((t) => ({
      id: (t._id as { toString(): string }).toString(),
      title: t.title,
      description: t.description,
      status: t.status,
      createdAt: (t.createdAt as Date).toISOString(),
    }));

    return Response.json({ success: true, data }, { status: 200 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch tasks";
    return Response.json({ success: false, message }, { status: 500 });
  }
}

/** POST /api/tasks — create a new task */
export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const { title, description, status } = body;

    if (!title || typeof title !== "string" || title.trim() === "") {
      return Response.json(
        { success: false, message: "Title is required" },
        { status: 400 }
      );
    }

    const task = await TaskModel.create({
      title: title.trim(),
      description: (description ?? "").trim(),
      status: status === "completed" ? "completed" : "pending",
    });

    return Response.json(
      {
        success: true,
        data: {
          id: task._id.toString(),
          title: task.title,
          description: task.description,
          status: task.status,
          createdAt: task.createdAt.toISOString(),
        },
      },
      { status: 201 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create task";
    return Response.json({ success: false, message }, { status: 500 });
  }
}
