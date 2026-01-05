"use server"

import { db } from "@/lib/db"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

export const deleteCourse = async (courseId: string) => {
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

    await db.course.delete({
      where: {
        id: courseId,
      }
    })

    revalidatePath(`/teacher/courses`)
    return { success: "Course deleted" }
  } catch (error) {
    console.log("[COURSE_DELETE]", error)
    return { error: "Something went wrong" }
  }
}
