"use server"

import * as z from "zod"
import { db } from "@/lib/db"
import { auth } from "@/auth"
import { Course } from "@prisma/client"
import { revalidatePath } from "next/cache"

// Schema can be expanded as we add more fields
const CourseUpdateSchema = z.object({
  title: z.string().min(1, "Title is required").optional(),
  description: z.string().optional(),
  price: z.coerce.number().optional(),
  category: z.enum(["COMMUNICATION", "TOEIC", "IELTS", "ESP", "GRAMMAR"]).optional(), // Match enum
  published: z.boolean().optional(),
})

export const updateCourse = async (
  courseId: string,
  values: z.infer<typeof CourseUpdateSchema>
) => {
  const session = await auth()
  
  if (!session?.user?.id) {
    return { error: "Unauthorized" }
  }

  const { title, description, price, category, published } = values

  try {
    const course = await db.course.findUnique({
      where: {
        id: courseId,
      }
    })

    if (!course || course.teacherId !== session.user.id) {
      return { error: "Unauthorized" }
    }

    await db.course.update({
      where: { id: courseId },
      data: {
        ...values,
      }
    })

    revalidatePath(`/teacher/courses/${courseId}`)
    return { success: "Course updated" }
  } catch (error) {
    console.log("[COURSE_UPDATE]", error)
    return { error: "Something went wrong" }
  }
}
