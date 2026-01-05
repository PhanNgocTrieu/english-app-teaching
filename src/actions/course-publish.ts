"use server"

import { db } from "@/lib/db"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

export const publishCourse = async (courseId: string) => {
  const session = await auth()

  if (!session?.user?.id) {
    return { error: "Unauthorized" }
  }

  try {
    const course = await db.course.findUnique({
      where: {
        id: courseId,
      },
      include: {
        modules: true,
      }
    })

    if (!course || course.teacherId !== session.user.id) {
      return { error: "Unauthorized" }
    }

    // specific validation for publish
    if (!course.title || !course.description || !course.price || !course.category || course.modules.length === 0) {
      return { error: "Missing required fields (Title, Description, Price, Category, or at least one Module)" }
    }

    const publishedCourse = await db.course.update({
      where: {
        id: courseId,
      },
      data: {
        published: true,
      }
    })

    revalidatePath(`/teacher/courses/${courseId}`)
    return { success: "Course published", course: publishedCourse }
  } catch (error) {
    console.log("[COURSE_PUBLISH]", error)
    return { error: "Something went wrong" }
  }
}

export const unpublishCourse = async (courseId: string) => {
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

    const unpublishedCourse = await db.course.update({
      where: {
        id: courseId,
      },
      data: {
        published: false,
      }
    })

    revalidatePath(`/teacher/courses/${courseId}`)
    return { success: "Course unpublished", course: unpublishedCourse }
  } catch (error) {
    console.log("[COURSE_UNPUBLISH]", error)
    return { error: "Something went wrong" }
  }
}
