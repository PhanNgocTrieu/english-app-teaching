import { redirect } from "next/navigation";
import { auth } from "@/auth"; // Update path if needed
import { db } from "@/lib/db";
import { getCourseWithProgress } from "@/actions/get-course-with-progress";
import { CourseSidebar } from "./_components/course-sidebar";
// import { CourseNavbar } from "./_components/course-navbar"; // Future: Mobile sidebar toggle

export default async function CourseLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ courseId: string }>;
}) {
  const session = await auth();
  const { courseId } = await params;

  if (!session?.user?.id) {
    return redirect("/login");
  }

  // Fetch course with progress
  const result = await getCourseWithProgress({
    userId: session.user.id,
    courseId,
  });

  if (!result || !result.course) {
    return redirect("/");
  }

  return (
    <div className="h-full">
      <div className="h-[80px] md:pl-80 fixed inset-y-0 w-full z-50">
        {/* <CourseNavbar 
            course={result.course}
            progressCount={result.progressCount}
        /> */}
        {/* Placeholder Navbar for MVP */}
        <div className="p-4 border-b h-full flex items-center bg-white shadow-sm">
             {/* Mobile sidebar trigger would go here */}
             <div className="ml-auto">
                 {/* Exit button */}
                 <a href="/dashboard" className="text-sm font-medium hover:opacity-75 transition">
                     Exit
                 </a>
             </div>
        </div>
      </div>
      
      <div className="hidden md:flex h-full w-80 flex-col fixed inset-y-0 z-50">
        <CourseSidebar
          course={result.course}
          progressCount={result.progressCount}
        />
      </div>
      
      <main className="md:pl-80 pt-[80px] h-full">
        {children}
      </main>
    </div>
  );
}
