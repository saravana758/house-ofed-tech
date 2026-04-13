import { connectDB } from "@/lib/db";
import TaskModel from "@/lib/models/Task";
import { NextRequest } from "next/server";

/** PUT /api/tasks/[id] — update title, description, and/or status */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await params;
    const body = await request.json();
    const { title, description, status } = body;

    const update: Record<string, string> = {};
    if (title !== undefined) update.title = String(title).trim();
    if (description !== undefined) update.description = String(description).trim();
    if (status === "pending" || status === "completed") update.status = status;

    const task = await TaskModel.findByIdAndUpdate(
      id,
      { $set: update },
      { new: true, runValidators: true }
    );

    if (!task) {
      return Response.json(
        { success: false, message: "Task not found" },
        { status: 404 }
      );
    }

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
      { status: 200 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update task";
    return Response.json({ success: false, message }, { status: 500 });
  }
}

/** DELETE /api/tasks/[id] — remove a task by id */
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await params;
    const task = await TaskModel.findByIdAndDelete(id);

    if (!task) {
      return Response.json(
        { success: false, message: "Task not found" },
        { status: 404 }
      );
    }

    return Response.json(
      { success: true, message: "Task deleted" },
      { status: 200 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to delete task";
    return Response.json({ success: false, message }, { status: 500 });
  }
}
