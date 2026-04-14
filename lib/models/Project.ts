import mongoose, { Schema, Document, Model } from "mongoose";

export interface IProject extends Document {
  name: string;
  description: string;
  status: "active" | "completed" | "paused";
  progress: number;
  tasksTotal: number;
  tasksDone: number;
  dueDate: Date;
  team: string[];
  gradient: string;
  tag: string;
  tagColor: string;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    status: {
      type: String,
      enum: ["active", "completed", "paused"],
      default: "active",
    },
    progress: { type: Number, default: 0 },
    tasksTotal: { type: Number, default: 0 },
    tasksDone: { type: Number, default: 0 },
    dueDate: { type: Date, required: true },
    team: [{ type: String }],
    gradient: { type: String, required: true },
    tag: { type: String, required: true },
    tagColor: { type: String, required: true },
  },
  { timestamps: true }
);

const ProjectModel: Model<IProject> =
  (mongoose.models.Project as Model<IProject>) ||
  mongoose.model<IProject>("Project", ProjectSchema);

export default ProjectModel;
