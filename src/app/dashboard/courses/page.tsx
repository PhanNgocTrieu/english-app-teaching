import Link from "next/link";
import { db } from "@/lib/db";
import { auth } from "@/auth";

export default async function CoursesPage() {
  const session = await auth();
  
  // For now, fetch ALL published courses
  const courses = await db.course.findMany({
    where: {
      published: true,
    },
    include: {
        modules: {
            select: { id: true }
        }
    },
    orderBy: {
      createdAt: "desc",
    }
  });

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Available Courses</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {courses.map((course) => (
          <Link href={`/courses/${course.id}`} key={course.id}>
            <div className="group hover:shadow-sm transition overflow-hidden border rounded-lg p-3 h-full">
              <div className="relative w-full aspect-video rounded-md overflow-hidden bg-slate-200">
                  {/* Thumbnail placeholder */}
                  {course.thumbnail ? (
                       // eslint-disable-next-line @next/next/no-img-element
                       <img 
                         src={course.thumbnail} 
                         alt={course.title} 
                         className="object-cover w-full h-full"
                       />
                  ) : (
                      <div className="flex items-center justify-center h-full text-slate-500">
                          Maybe a nice image?
                      </div>
                  )}
              </div>
              <div className="flex flex-col pt-2">
                <div className="text-lg md:text-base font-medium group-hover:text-indigo-700 transition">
                  {course.title}
                </div>
                <p className="text-xs text-muted-foreground">
                  {course.category}
                </p>
                <div className="my-3 flex items-center gap-x-2 text-sm md:text-xs">
                   <div className="flex items-center gap-x-1 text-slate-500">
                        {/* Modules count */}
                        {course.modules.length} {course.modules.length === 1 ? 'Chapter' : 'Chapters'}
                   </div>
                </div>
                <div className="mt-auto flex items-center justify-between font-medium">
                    {course.price === 0 ? "Free" : `$${course.price}`}
                </div>
              </div>
            </div>
          </Link>
        ))}
        {courses.length === 0 && (
          <div className="text-center text-sm text-muted-foreground mt-10">
            No courses found
          </div>
        )}
      </div>
    </div>
  );
}
