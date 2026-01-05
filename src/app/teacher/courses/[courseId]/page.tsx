import { auth } from "@/auth"
import { db } from "@/lib/db"
import { redirect } from "next/navigation"
import { LayoutDashboard, ListChecks } from "lucide-react"

// We will creating these components next
import { IconBadge } from "@/components/icon-badge"
import { TitleForm } from "@/components/course/title-form"
import { DescriptionForm } from "@/components/course/description-form" 
import { PriceForm } from "@/components/course/price-form"
import { CategoryForm } from "@/components/course/category-form"
import { ChaptersForm } from "@/components/course/chapters-form"
import { CourseActions } from "@/components/course/course-actions"

export default async function CourseIdPage({
  params
}: {
  params: Promise<{ courseId: string }>
}) {
  const session = await auth()
  const { courseId } = await params

  if (!session?.user?.id) return redirect("/login")

  const course = await db.course.findUnique({
    where: {
      id: courseId,
    },
    include: {
      modules: {
        orderBy: {
          order: "asc",
        },
      },
    },
  })

  if (!course || course.teacherId !== session.user.id) {
    return redirect("/teacher/courses")
  }

  const requiredFields = [
    course.title,
    course.description,
    course.price,
    course.category,
    course.modules.length > 0, // Require at least one module
  ]

  const totalFields = requiredFields.length
  const completedFields = requiredFields.filter(Boolean).length

  const completionText = `(${completedFields}/${totalFields})`

  const isComplete = requiredFields.every(Boolean)

  return (
    <div className="p-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-y-2">
          <h1 className="text-2xl font-medium">
            Course Setup
          </h1>
          <span className="text-sm text-slate-700">
            Complete all fields {completionText}
          </span>
        </div>
        <CourseActions
          disabled={!isComplete}
          courseId={course.id}
          isPublished={course.published}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
        <div>
          <div className="flex items-center gap-x-2">
            <IconBadge icon={LayoutDashboard} />
            <h2 className="text-xl">
              Customize your course
            </h2>
          </div>
          <TitleForm
            initialData={course}
            courseId={course.id}
          />
          <DescriptionForm
            initialData={course}
            courseId={course.id}
          />
          <CategoryForm
            initialData={course}
            courseId={course.id}
          />
        </div>
        <div className="space-y-6">
          <div className="flex items-center gap-x-2">
            <IconBadge icon={ListChecks} />
            <h2 className="text-xl">
              Course chapters
            </h2>
          </div>
          <div>
            <ChaptersForm
                initialData={course}
                courseId={course.id}
            />
          </div>

          <div className="flex items-center gap-x-2">
             <IconBadge icon={ListChecks} /> {/* Placeholder icon */}
             <h2 className="text-xl">
                Sell your course
             </h2>
          </div>
          <PriceForm
            initialData={course}
            courseId={course.id}
          />
        </div>
      </div>
    </div>
  )
}
