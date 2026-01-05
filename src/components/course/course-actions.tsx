"use client"

import { Trash } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { deleteCourse } from "@/actions/course-delete"
import { publishCourse, unpublishCourse } from "@/actions/course-publish"
// import { ConfirmModal } from "@/components/modals/confirm-modal" // Need to create this or use simple confirm for now

interface CourseActionsProps {
  disabled: boolean;
  courseId: string;
  isPublished: boolean;
}

export const CourseActions = ({
  disabled,
  courseId,
  isPublished
}: CourseActionsProps) => {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const onClick = async () => {
    try {
      setIsLoading(true)

      if (isPublished) {
        await unpublishCourse(courseId)
        toast.success("Course unpublished")
      } else {
        await publishCourse(courseId)
        toast.success("Course published")
             // Here we could add confetti
      }

      router.refresh()
    } catch {
      toast.error("Something went wrong")
    } finally {
      setIsLoading(false)
    }
  }
  
  const onDelete = async () => {
      // Simple confirm replacement for modal
      if (!confirm("Are you sure you want to delete this course?")) return;

      try {
        setIsLoading(true)
        await deleteCourse(courseId)
        toast.success("Course deleted")
        router.push(`/teacher/courses`)
        router.refresh()
      } catch {
        toast.error("Something went wrong")
      } finally {
        setIsLoading(false)
      }
  }

  return (
    <div className="flex items-center gap-x-2">
      <Button
        onClick={onClick}
        disabled={disabled || isLoading}
        variant="outline"
        size="sm"
      >
        {isPublished ? "Unpublish" : "Publish"}
      </Button>
      <Button size="sm" variant="destructive" disabled={isLoading} onClick={onDelete}>
        <Trash className="h-4 w-4" />
      </Button>
    </div>
  )
}
