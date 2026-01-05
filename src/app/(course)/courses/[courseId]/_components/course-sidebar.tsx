import { auth } from "@/auth"
import { db } from "@/lib/db"
import { redirect } from "next/navigation"
import { CourseSidebarItem } from "./course-sidebar-item"
// import { CourseProgress } from "@/components/course-progress"; // Future

interface CourseSidebarProps {
  course: any; // Type strictly later with Prisma types
  progressCount: number;
}

export const CourseSidebar = async ({
  course,
  progressCount,
}: CourseSidebarProps) => {
  const session = await auth();
  
  // Note: We are passing 'course' which contains modules and lessons
  
  return (
    <div className="h-full border-r flex flex-col overflow-y-auto shadow-sm">
      <div className="p-8 flex flex-col border-b">
        <h1 className="font-semibold text-lg">
          {course.title}
        </h1>
        {/* Progress bar here later */}
      </div>
      <div className="flex flex-col w-full">
        {course.modules.map((module: any) => (
            <div key={module.id} className="border-b">
                <div className="p-4 bg-slate-50 font-medium text-sm text-slate-700">
                    {module.title}
                </div>
                <div className="flex flex-col">
                    {module.lessons.map((lesson: any) => (
                        <CourseSidebarItem
                            key={lesson.id}
                            id={lesson.id}
                            label={lesson.title}
                            isCompleted={false} // Todo: Real progress
                            courseId={course.id}
                            isLocked={!lesson.isFree && false} // Todo: Check if purchased (passed as prop?)
                            moduleId={module.id} // Not strictly needed for link but good for context
                        />
                    ))}
                </div>
            </div>
        ))}
      </div>
    </div>
  )
}
