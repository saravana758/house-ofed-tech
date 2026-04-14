import { auth } from "@/auth";
import { UserRole } from "@/lib/models/User";

/**
 * Server-side helper to check if the current user has a specific role.
 * Can be used in Server Components, Server Actions, and API routes.
 */
export async function checkRole(requiredRole: UserRole | UserRole[]) {
  const session = await auth();
  const userRole = (session?.user as any)?.role as UserRole;

  if (!userRole) return false;

  if (Array.isArray(requiredRole)) {
    return requiredRole.includes(userRole);
  }

  return userRole === requiredRole;
}

/**
 * Server-side helper to get the current session.
 */
export async function getSession() {
  return await auth();
}

/**
 * Server-side helper to check if user is admin.
 */
export async function isAdmin() {
  return await checkRole(UserRole.ADMIN);
}
