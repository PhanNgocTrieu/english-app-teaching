"use server"

import * as z from "zod"
import { db } from "@/lib/db"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

const CreateModuleSchema = z.object({
  title: z.string().min(1),
})

export const createModule = async (
  courseId: string,
  values: z.infer<typeof CreateModuleSchema>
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

    const lastModule = await db.module.findFirst({
      where: {
        courseId: courseId,
      },
      orderBy: {
        order: "desc",
      },
    })

    const newOrder = lastModule ? lastModule.order + 1 : 1

    const module = await db.module.create({
      data: {
        title,
        courseId,
        order: newOrder,
      }
    })

    revalidatePath(`/teacher/courses/${courseId}`)
    return { success: "Module created", id: module.id }
  } catch (error) {
    console.log("[MODULE_CREATE]", error)
    return { error: "Something went wrong" }
  }
}
