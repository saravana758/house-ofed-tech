import mongoose, { Schema, Document, Model } from "mongoose";

export interface ITeamMember extends Document {
  name: string;
  role: string;
  email: string;
  avatar: string;
  gradient: string;
  status: "online" | "away" | "offline";
  tasksCompleted: number;
  tasksPending: number;
  department: string;
  roleIcon: string;
  roleColor: string;
  createdAt: Date;
  updatedAt: Date;
}

const TeamMemberSchema = new Schema<ITeamMember>(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    avatar: { type: String, required: true },
    gradient: { type: String, required: true },
    status: {
      type: String,
      enum: ["online", "away", "offline"],
      default: "online",
    },
    tasksCompleted: { type: Number, default: 0 },
    tasksPending: { type: Number, default: 0 },
    department: { type: String, required: true },
    roleIcon: { type: String, required: true },
    roleColor: { type: String, required: true },
  },
  { timestamps: true }
);

const TeamMemberModel: Model<ITeamMember> =
  (mongoose.models.TeamMember as Model<ITeamMember>) ||
  mongoose.model<ITeamMember>("TeamMember", TeamMemberSchema);

export default TeamMemberModel; // Wait, calling it TeamModel or TeamMemberModel? Better be consistent.
