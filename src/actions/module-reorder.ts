"use server"

import { db } from "@/lib/db"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

export const reorderModules = async (
  courseId: string,
  updateData: { id: string; position: number }[]
) => {
  const session = await auth()

  if (!session?.user?.id) {
    return { error: "Unauthorized" }
  }

  try {
    const course = await db.course.findUnique({
      where: {
        id: courseId,
      }
    })

    if (!course || course.teacherId !== session.user.id) {
      return { error: "Unauthorized" }
    }

    // Use transaction to update all modules
    for (const item of updateData) {
      await db.module.update({
        where: { id: item.id },
        data: { order: item.position }
      })
    }

    revalidatePath(`/teacher/courses/${courseId}`)
    return { success: "Modules reordered" }
  } catch (error) {
    console.log("[MODULE_REORDER]", error)
    return { error: "Something went wrong" }
  }
}
