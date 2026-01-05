import { db } from "@/lib/db";
import { redirect } from "next/navigation";

export default async function CourseIdPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;

  const course = await db.course.findUnique({
    where: {
      id: courseId,
    },
    include: {
      modules: {
        orderBy: {
          order: "asc",
        },
        include: {
          lessons: {
            where: {
              // published: true, // Schema check: Lesson has no 'published', just 'isFree' and maybe existance.
            },
            orderBy: {
              order: "asc", 
            }
          }
        }
      }
    }
  });

  if (!course) {
    return redirect("/");
  }

  // Redirect to first lesson
  const firstModule = course.modules[0];
  const firstLesson = firstModule?.lessons[0];
  
  if (firstLesson) {
      return redirect(`/courses/${course.id}/lessons/${firstLesson.id}`);
  }

  return (
      <div className="p-6">
          <h1 className="text-2xl font-bold">{course.title}</h1>
          <p className="mt-2 text-slate-500">{course.description}</p>
          <div className="mt-6">
              <p>No lessons available yet.</p>
          </div>
      </div>
  )
}
