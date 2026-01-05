"use server"

import * as z from "zod"
import { db } from "@/lib/db"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"
import { LessonType } from "@prisma/client"

export const updateLesson = async (
  courseId: string,
  moduleId: string,
  lessonId: string,
  values: {
    title?: string;
    description?: string;
    isFree?: boolean;
    contentUrl?: string; // Video URL
    contentText?: string; // Markdown/HTML
    type?: LessonType;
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
    
    // Verify module belongs to course
    const module = await db.module.findUnique({
        where: { id: moduleId, courseId }
    })
    
    if (!module) return { error: "Unauthorized" }

    const lesson = await db.lesson.update({
      where: {
        id: lessonId,
        moduleId: moduleId,
      },
      data: {
        ...values,
      }
    })

    revalidatePath(`/teacher/courses/${courseId}/chapters/${moduleId}/lessons/${lessonId}`)
    // Also revalidate list views
    revalidatePath(`/teacher/courses/${courseId}/chapters/${moduleId}`)
    
    return { success: "Lesson updated", lesson }
  } catch (error) {
    console.log("[LESSON_UPDATE]", error)
    return { error: "Something went wrong" }
  }
}
