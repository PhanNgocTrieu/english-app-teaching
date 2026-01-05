"use server"

import * as z from "zod"
import { db } from "@/lib/db"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"
import { Role } from "@prisma/client"

// Simple schema for settings
const SettingsSchema = z.object({
  name: z.string().min(1, "Name is required"),
  role: z.enum([Role.LEARNER, Role.TEACHER]),
})

export const updateSettings = async (values: z.infer<typeof SettingsSchema>) => {
  const session = await auth()
  const user = session?.user

  if (!user || !user.id) {
    return { error: "Unauthorized" }
  }

  const validatedFields = SettingsSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: "Invalid fields!" }
  }

  const { name, role } = validatedFields.data

  // Prevent changing role if user is ADMIN, or allow admin to be whatever?
  // Let's say ADMIN cannot change their role to something else via this form to prevent lockout.
  // Actually, we should check current role from DB.
  
  const dbUser = await db.user.findUnique({
    where: { id: user.id }
  })

  if (!dbUser) {
    return { error: "Unauthorized" }
  }

  // If user is ADMIN, they stay ADMIN.
  // If user is LEARNER or TEACHER, they can switch between them (for MVP flexibility)
  let newRole = role;
  if (dbUser.role === Role.ADMIN) {
    newRole = Role.ADMIN;
  }

  await db.user.update({
    where: { id: user.id },
    data: {
      name,
      role: newRole
    }
  })

  revalidatePath("/dashboard")
  return { success: "Settings updated!" }
}
