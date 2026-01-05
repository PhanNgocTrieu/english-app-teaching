import { auth } from "@/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Eye, LayoutDashboard, Video } from "lucide-react"

import { db } from "@/lib/db"
import { IconBadge } from "@/components/icon-badge"
import { ChapterTitleForm } from "@/components/course/chapter-title-form"
import { LessonsForm } from "@/components/course/lessons-form"

export default async function ChapterIdPage({
  params
}: {
  params: Promise<{ courseId: string; chapterId: string }>
}) {
  const session = await auth()
  const { courseId, chapterId } = await params

  if (!session?.user?.id) {
    return redirect("/login")
  }

  const chapter = await db.module.findUnique({
    where: {
      id: chapterId,
      courseId: courseId
    },
    include: {
      lessons: {
        orderBy: {
          order: "asc",
        }
      }
    }
  })

  if (!chapter) {
    return redirect("/teacher/courses") 
    // Ideally verify course ownership too, but findUnique with courseId helps.
  }

  // TODO: Verify Course Ownership strictly? 
  // currently we rely on `courseId` filter on module, but user could technically guess a courseId they don't own? 
  // No, `findUnique` ensures module is in that course. But we should check if USER owns the course.
  
  const course = await db.course.findUnique({
      where: { id: courseId }
  })
  
  if (!course || course.teacherId !== session.user.id) {
      return redirect("/teacher/courses")
  }

  const requiredFields = [
    chapter.title,
    // chapter.description, // Schema doesn't have description for module?? Let's check schema.
    // Schema: Module { id, courseId, title, order, lessons, ... }
    // It seems Module does NOT have description. Only Lesson and Course have description.
    // So only Title is required.
    // And Lessons.
  ]

  const totalFields = requiredFields.length
  const completedFields = requiredFields.filter(Boolean).length

  const completionText = `(${completedFields}/${totalFields})`

  return (
    <div className="p-6">
      <div className="flex items-center justify-between">
        <div className="w-full">
          <Link
            href={`/teacher/courses/${courseId}`}
            className="flex items-center text-sm hover:opacity-75 transition mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to course setup
          </Link>
          <div className="flex items-center justify-between w-full">
            <div className="flex flex-col gap-y-2">
              <h1 className="text-2xl font-medium">
                Chapter Creation
              </h1>
              <span className="text-sm text-slate-700">
                Complete all fields {completionText}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-x-2">
              <IconBadge icon={LayoutDashboard} />
              <h2 className="text-xl">
                Customize your chapter
              </h2>
            </div>
            <ChapterTitleForm
              initialData={chapter}
              courseId={courseId}
              chapterId={chapterId}
            />
          </div>
        </div>
        <div>
          <div className="flex items-center gap-x-2">
            <IconBadge icon={Video} />
            <h2 className="text-xl">
              Add Lessons
            </h2>
          </div>
          <LessonsForm
            initialData={chapter}
            courseId={courseId}
            moduleId={chapterId}
          />
        </div>
      </div>
    </div>
  )
}
