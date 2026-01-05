"use client"

import * as z from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Pencil, Video } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { updateLesson } from "@/actions/lesson-update"

interface LessonVideoFormProps {
  initialData: {
    contentUrl?: string | null;
  };
  courseId: string;
  moduleId: string;
  lessonId: string;
}

const formSchema = z.object({
  contentUrl: z.string().min(1, {
      message: "Video URL is required",
  }),
})

export const LessonVideoForm = ({
  initialData,
  courseId,
  moduleId,
  lessonId
}: LessonVideoFormProps) => {
  const [isEditing, setIsEditing] = useState(false)

  const toggleEdit = () => setIsEditing((current) => !current)

  const router = useRouter()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      contentUrl: initialData.contentUrl || "",
    },
  })

  const { isSubmitting, isValid } = form.formState

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const response = await updateLesson(courseId, moduleId, lessonId, values)
      if (response.error) {
         toast.error(response.error)
      } else {
         toast.success("Lesson video updated")
         toggleEdit()
         router.refresh()
      }
    } catch {
      toast.error("Something went wrong")
    }
  }

  return (
    <div className="mt-6 border bg-slate-100 rounded-md p-4">
      <div className="font-medium flex items-center justify-between">
        Lesson video
        <Button onClick={toggleEdit} variant="ghost">
          {isEditing ? (
            <>Cancel</>
          ) : (
            <>
              <Pencil className="h-4 w-4 mr-2" />
              Edit video
            </>
          )}
        </Button>
      </div>
      {!isEditing && (
        !initialData.contentUrl ? (
            <div className="flex items-center justify-center h-60 bg-slate-200 rounded-md mt-2">
                <Video className="h-10 w-10 text-slate-500" />
            </div>
        ) : (
             <div className="relative aspect-video mt-2">
                 {/* Simplified video display */}
                 <div className="flex items-center justify-center h-full bg-slate-800 text-white rounded-md">
                     Video URL: {initialData.contentUrl}
                 </div>
            </div>
        )
      )}
      {isEditing && (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-4">
            <FormField
              control={form.control}
              name="contentUrl"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      disabled={isSubmitting}
                      placeholder="e.g. 'https://youtube.com/watch?v=...'"
                      {...field}
                    />
                  </FormControl>
                  <div className="text-xs text-muted-foreground">
                    Enter a video URL (e.g. YouTube, Vimeo)
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex items-center gap-x-2">
              <Button
                disabled={!isValid || isSubmitting}
                type="submit"
              >
                Save
              </Button>
            </div>
          </form>
        </Form>
      )}
    </div>
  )
}
