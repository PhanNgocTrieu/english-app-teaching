import { auth } from "@/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Eye, LayoutDashboard, Video, FileText } from "lucide-react"

import { db } from "@/lib/db"
import { IconBadge } from "@/components/icon-badge"
import { LessonTitleForm } from "@/components/course/lesson-title-form"
import { LessonDescriptionForm } from "@/components/course/lesson-description-form"
import { LessonAccessForm } from "@/components/course/lesson-access-form"
import { LessonVideoForm } from "@/components/course/lesson-video-form"

export default async function LessonIdPage({
  params
}: {
  params: Promise<{ courseId: string; chapterId: string; lessonId: string }>
}) {
  const session = await auth()
  const { courseId, chapterId, lessonId } = await params

  if (!session?.user?.id) {
    return redirect("/login")
  }

  const lesson = await db.lesson.findUnique({
    where: {
      id: lessonId,
      moduleId: chapterId,
    }
  })

  if (!lesson) {
    return redirect("/teacher/courses") 
  }
  
  // Verify ownership via course
  const course = await db.course.findUnique({
      where: { id: courseId }
  })
  
  if (!course || course.teacherId !== session.user.id) {
      return redirect("/teacher/courses")
  }

  const requiredFields = [
    lesson.title,
    lesson.description,
    lesson.contentUrl,
  ]

  const totalFields = requiredFields.length
  const completedFields = requiredFields.filter(Boolean).length

  const completionText = `(${completedFields}/${totalFields})`

  return (
    <div className="p-6">
      <div className="flex items-center justify-between">
        <div className="w-full">
          <Link
            href={`/teacher/courses/${courseId}/chapters/${chapterId}`}
            className="flex items-center text-sm hover:opacity-75 transition mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to chapter setup
          </Link>
          <div className="flex items-center justify-between w-full">
            <div className="flex flex-col gap-y-2">
              <h1 className="text-2xl font-medium">
                Lesson Creation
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
                Customize your lesson
              </h2>
            </div>
            <LessonTitleForm
              initialData={lesson}
              courseId={courseId}
              moduleId={chapterId}
              lessonId={lessonId}
            />
            <LessonDescriptionForm
              initialData={lesson}
              courseId={courseId}
              moduleId={chapterId}
              lessonId={lessonId}
            />
            <div className="flex items-center gap-x-2">
              <IconBadge icon={Eye} />
              <h2 className="text-xl">
                Access Settings
              </h2>
            </div>
            <LessonAccessForm
              initialData={lesson}
              courseId={courseId}
              moduleId={chapterId}
              lessonId={lessonId}
            />
          </div>
        </div>
        <div>
          <div className="flex items-center gap-x-2">
            <IconBadge icon={Video} />
            <h2 className="text-xl">
              Content
            </h2>
          </div>
        <div>
          <div className="flex items-center gap-x-2">
            <IconBadge icon={Video} />
            <h2 className="text-xl">
              Add a video
            </h2>
          </div>
          <LessonVideoForm
             initialData={lesson}
             courseId={courseId}
             moduleId={chapterId}
             lessonId={lessonId}
          />
        </div>
        </div>
      </div>
    </div>
  )
}
