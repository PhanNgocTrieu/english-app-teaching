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
import { createModule } from "@/actions/module-create"
import { cn } from "@/lib/utils"
// import { ModulesList } from "./modules-list" // Will create this

interface ChaptersFormProps {
  initialData: {
    modules: { id: string; title: string; order: number }[];
  };
  courseId: string;
}

const formSchema = z.object({
  title: z.string().min(1),
})

export const ChaptersForm = ({
  initialData,
  courseId
}: ChaptersFormProps) => {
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
      const response = await createModule(courseId, values)
      if (response.error) {
         toast.error(response.error)
      } else {
         toast.success("Module created")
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
        Course modules
        <Button onClick={toggleCreating} variant="ghost">
          {isCreating ? (
            <>Cancel</>
          ) : (
            <>
              <PlusCircle className="h-4 w-4 mr-2" />
              Add module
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
                      placeholder="e.g. 'Introduction to the course'"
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
          !initialData.modules.length && "text-slate-500 italic"
        )}>
          {!initialData.modules.length && "No modules"}
          
          {/* List display */}
          {initialData.modules.length > 0 && (
             <div className="flex flex-col gap-y-2">
                {initialData.modules.map((module) => (
                    <div key={module.id} className="flex items-center gap-x-2 bg-slate-200 border-slate-200 border text-slate-700 rounded-md mb-2 text-sm p-2">
                        <div className="flex-1">
                             {module.title}
                        </div>
                        <div className="ml-auto pr-2 flex items-center gap-x-2">
                           <Pencil 
                              onClick={() => router.push(`/teacher/courses/${courseId}/chapters/${module.id}`)}
                              className="w-4 h-4 cursor-pointer hover:opacity-75 transition"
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
          Drag and drop to reorder modules (Coming soon)
        </p>
      )}
    </div>
  )
}
