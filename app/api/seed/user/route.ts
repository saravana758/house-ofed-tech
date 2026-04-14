import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import UserModel, { UserRole } from "@/lib/models/User";
import bcrypt from "bcryptjs";

export async function GET() {
  try {
    await connectDB();

    // Check if admin already exists
    const adminExists = await UserModel.findOne({ email: "admin@house.com" });
    if (adminExists) {
      return NextResponse.json({ message: "Admin user already exists" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash("admin123", 12);

    const admin = await UserModel.create({
      name: "Super Admin",
      email: "admin@house.com",
      password: hashedPassword,
      role: UserRole.ADMIN,
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Admin",
    });

    // Create a regular user too for testing granular auth
    const userHashedPassword = await bcrypt.hash("user123", 12);
    await UserModel.create({
      name: "Regular User",
      email: "user@house.com",
      password: userHashedPassword,
      role: UserRole.USER,
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=User",
    });

    return NextResponse.json({
      message: "Seed successful",
      admin: {
        email: admin.email,
        password: "admin123",
        role: admin.role,
      },
      user: {
        email: "user@house.com",
        password: "user123",
        role: "USER",
      }
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
