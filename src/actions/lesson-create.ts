"use server"

import * as z from "zod"
import { db } from "@/lib/db"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

const CreateLessonSchema = z.object({
  title: z.string().min(1),
})

export const createLesson = async (
  courseId: string,
  moduleId: string,
  values: z.infer<typeof CreateLessonSchema>
) => {
  const session = await auth()
  
  if (!session?.user?.id) {
    return { error: "Unauthorized" }
  }

  const { title } = values

  try {
    const course = await db.course.findUnique({
      where: {
        id: courseId,
      }
    })

    if (!course || course.teacherId !== session.user.id) {
      return { error: "Unauthorized" }
    }

    const module = await db.module.findUnique({
      where: {
        id: moduleId,
        courseId: courseId,
      }
    })

    if (!module) {
      return { error: "Module not found" }
    }

    const lastLesson = await db.lesson.findFirst({
      where: {
        moduleId: moduleId,
      },
      orderBy: {
        order: "desc",
      },
    })

    const newOrder = lastLesson ? lastLesson.order + 1 : 1

    const lesson = await db.lesson.create({
      data: {
        title,
        moduleId,
        order: newOrder,
      }
    })

    revalidatePath(`/teacher/courses/${courseId}/chapters/${moduleId}`)
    return { success: "Lesson created", id: lesson.id }
  } catch (error) {
    console.log("[LESSON_CREATE]", error)
    return { error: "Something went wrong" }
  }
}
