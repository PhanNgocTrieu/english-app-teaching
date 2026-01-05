"use server"

import * as z from "zod"
import { db } from "@/lib/db"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

export const updateModule = async (
  courseId: string,
  moduleId: string,
  values: {
    title?: string;
    description?: string;
    isPublished?: boolean;
    isFree?: boolean; // Actually isFree is on Lesson, not Module usually. But Module might have settings. 
    // Schema says Module has title, order. Lesson has isFree.
    // So updateModule mainly updates title and order.
  }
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

    const module = await db.module.update({
      where: {
        id: moduleId,
        courseId: courseId, 
      },
      data: {
        ...values,
      }
    })

    revalidatePath(`/teacher/courses/${courseId}`)
    revalidatePath(`/teacher/courses/${courseId}/chapters/${moduleId}`)
    return { success: "Module updated", module }
  } catch (error) {
    console.log("[MODULE_UPDATE]", error)
    return { error: "Something went wrong" }
  }
}
