"use server"

import * as z from "zod"
import { db } from "@/lib/db"
import { auth } from "@/auth"
import { redirect } from "next/navigation"

const CreateCourseSchema = z.object({
  title: z.string().min(1, {
    message: "Title is required",
  }),
})

export const createCourse = async (values: z.infer<typeof CreateCourseSchema>) => {
  const session = await auth()
  
  if (!session?.user?.id) {
    return { error: "Unauthorized" }
  }

  const validatedFields = CreateCourseSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: "Invalid fields" }
  }

  const { title } = validatedFields.data

  try {
    const course = await db.course.create({
      data: {
        teacherId: session.user.id,
        title,
      }
    })
    return { id: course.id }
  } catch (error) {
    console.log("[COURSE_CREATE]", error)
    return { error: "Something went wrong" }
  }
}
