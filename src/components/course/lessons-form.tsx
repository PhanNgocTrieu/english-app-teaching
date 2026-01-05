"use client"

import * as z from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Loader2, PlusCircle, Pencil } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import { createLesson } from "@/actions/lesson-create"
import { cn } from "@/lib/utils"
// import { LessonsList } from "./lessons-list" // Will create this later for creating complex list with DND

interface LessonsFormProps {
  initialData: {
    lessons: { id: string; title: string; order: number; isFree: boolean }[];
  };
  courseId: string;
  moduleId: string;
}

const formSchema = z.object({
  title: z.string().min(1),
})

export const LessonsForm = ({
  initialData,
  courseId,
  moduleId
}: LessonsFormProps) => {
  const [isCreating, setIsCreating] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)

  const toggleCreating = () => setIsCreating((current) => !current)

  const router = useRouter()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
    },
  })

  const { isSubmitting, isValid } = form.formState

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const response = await createLesson(courseId, moduleId, values)
      if (response.error) {
         toast.error(response.error)
      } else {
         toast.success("Lesson created")
         toggleCreating()
         form.reset()
         router.refresh()
      }
    } catch {
      toast.error("Something went wrong")
    }
  }

  return (
    <div className="mt-6 border bg-slate-100 rounded-md p-4">
      <div className="font-medium flex items-center justify-between">
        Module lessons
        <Button onClick={toggleCreating} variant="ghost">
          {isCreating ? (
            <>Cancel</>
          ) : (
            <>
              <PlusCircle className="h-4 w-4 mr-2" />
              Add lesson
            </>
          )}
        </Button>
      </div>
      
      {isCreating && (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      disabled={isSubmitting}
                      placeholder="e.g. 'Introduction to the lesson'"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              disabled={!isValid || isSubmitting}
              type="submit"
            >
              Create
            </Button>
          </form>
        </Form>
      )}

      {!isCreating && (
        <div className={cn(
          "text-sm mt-2",
          !initialData.lessons.length && "text-slate-500 italic"
        )}>
          {!initialData.lessons.length && "No lessons"}
          
          {/* List display */}
          {initialData.lessons.length > 0 && (
             <div className="flex flex-col gap-y-2">
                {initialData.lessons.map((lesson) => (
                    <div key={lesson.id} className="flex items-center gap-x-2 bg-slate-200 border-slate-200 border text-slate-700 rounded-md mb-2 text-sm p-2">
                         <div className="flex-1">
                             {lesson.title}
                        </div>
                         <div className="ml-auto pr-2 flex items-center gap-x-2">
                             <Pencil
                                className="w-4 h-4 cursor-pointer hover:opacity-75 transition"
                                onClick={() => router.push(`/teacher/courses/${courseId}/chapters/${moduleId}/lessons/${lesson.id}`)}
                             />
                        </div>
                    </div>
                ))}
            </div>
          )}
        </div>
      )}
      
      {!isCreating && (
        <p className="text-xs text-muted-foreground mt-4">
          Drag and drop to reorder lessons (Coming soon)
        </p>
      )}
    </div>
  )
}
