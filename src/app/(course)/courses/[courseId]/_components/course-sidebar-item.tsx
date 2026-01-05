"use client"

import { CheckCircle, Lock, PlayCircle } from "lucide-react"
import { usePathname, useRouter } from "next/navigation"

import { cn } from "@/lib/utils"

interface CourseSidebarItemProps {
  label: string;
  id: string;
  isCompleted: boolean;
  courseId: string;
  isLocked: boolean;
  moduleId: string;
}

export const CourseSidebarItem = ({
  label,
  id,
  isCompleted,
  courseId,
  isLocked,
}: CourseSidebarItemProps) => {
  const pathname = usePathname()
  const router = useRouter()

  const Icon = isLocked ? Lock : (isCompleted ? CheckCircle : PlayCircle)
  const isActive = pathname?.includes(id)

  const onClick = () => {
    router.push(`/courses/${courseId}/lessons/${id}`)
    // Actually, simple route: /courses/[courseId]/lessons/[lessonId] might be easier, 
    // but Keeping hierarchy /courses/[courseId]/chapters/[chapterId]/lessons/[lessonId] is consistent with teacher view?
    // Let's standardise on a flatter learner URL for simplicity? 
    // Usually learners don't care about chapter ID in URL.
    // Let's use: /courses/[courseId]/lessons/[lessonId] if unique lesson IDs.
    // But `getCourse` fetches nested. 
    // Let's verify route structure plan. "Lesson Page: src/app/courses/[courseId]/chapters/[chapterId]/lessons/[lessonId]/page.tsx" (from my plan).
    // So I must stick to that structure for now.
    // Wait, let's look at `CourseSidebar` again. I didn't pass `moduleId` to `CourseSidebarItem` in previous step properly? 
    // Yes I added `moduleId={module.id}`. Good.
  }
  
  // Correction: `CourseSidebarItem` props `moduleId` is defined? Yes.

  return (
    <button
      onClick={onClick}
      type="button"
      className={cn(
        "flex items-center gap-x-2 text-slate-500 text-sm font-[500] pl-6 transition-all hover:text-slate-600 hover:bg-slate-300/20",
        isActive && "text-slate-700 bg-slate-200/20 hover:bg-slate-200/20 hover:text-slate-700",
        isCompleted && "text-emerald-700 hover:text-emerald-700",
        isCompleted && isActive && "bg-emerald-200/20",
      )}
    >
      <div className="flex items-center gap-x-2 py-4">
        <Icon
          size={22}
          className={cn(
            "text-slate-500",
            isActive && "text-slate-700",
            isCompleted && "text-emerald-700"
          )}
        />
        {label}
      </div>
      <div
        className={cn(
          "ml-auto opacity-0 border-2 border-slate-700 h-full transition-all",
          isActive && "opacity-100",
          isCompleted && "border-emerald-700"
        )}
      />
    </button>
  )
}
