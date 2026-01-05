import { redirect } from "next/navigation"
import { auth } from "@/auth"

import { getCourseWithProgress } from "@/actions/get-course-with-progress" // We fetch full course? Or just lesson?
// We need specific lesson info. But getCourseWithProgress gives all modules/lessons.
// Better to just check access here.
import { db } from "@/lib/db"

// Components
import { Separator } from "@/components/ui/separator"
import { VideoPlayer } from "../../_components/video-player"

export default async function LessonIdPage({
  params
}: {
  params: Promise<{ courseId: string; lessonId: string }>
}) {
  const session = await auth();
  const { courseId, lessonId } = await params;

  if (!session?.user?.id) {
    return redirect("/login");
  }

  // 1. Fetch Lesson
  const lesson = await db.lesson.findUnique({
    where: {
      id: lessonId,
    }
  });

  if (!lesson) {
    return redirect(`/courses/${courseId}`);
  }

  // 2. Fetch Module (to know context if needed, but sidebar handles nav)
  
  // 3. Check purchase / Free Preview
  const enrollment = await db.enrollment.findUnique({
      where: {
          userId_courseId: {
              userId: session.user.id,
              courseId: courseId,
          }
      }
  })

  // Access logic: user has enrollment OR lesson is free
  const isLocked = !lesson.isFree && !enrollment;

  if (isLocked) {
      // If locked, we still show the page but maybe with a "Buy" overlay?
      // Or redirect? For specific lesson page, usually we show title but lock video.
  }
  
  // Simple check for now:
  // if (isLocked) { 
  //     return redirect(`/courses/${courseId}`); // Or show locked message 
  // }
  
  // We need to fetch the course title for the page metadata effectively, but let's stick to lesson content.

  return (
    <div className="flex flex-col max-w-4xl mx-auto pb-20">
      <div className="p-4 mt-4">
        {/* Video Player */}
        <div className="border rounded-md bg-slate-900 overflow-hidden">
             <VideoPlayer
                 url={lesson.contentUrl || ""}
                 title={lesson.title}
                 isLocked={isLocked}
             />
        </div>
      </div>
      
      <div className="p-4 flex flex-col items-start gap-y-2">
         {/* Navigation Buttons (Prev/Next) - Todo */}
      </div>
      
      <div className="p-4 space-y-4">
          <h2 className="text-2xl font-semibold">
              {lesson.title}
          </h2>
          <Separator />
          <div>
            {/* Description / Content Text (HTML?) */}
            {/* For now just text */}
            <p className="text-slate-700">
                {lesson.description}
            </p>
          </div>
      </div>
    </div>
  )
}
