import { auth } from "@/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BarChart, List, PlusCircle, LogOut, ArrowLeft } from "lucide-react"
import { Role } from "@prisma/client"

export default async function TeacherLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  if (!session?.user?.id) {
    redirect("/login")
  }

  // Strict check for Teacher/Admin
  // @ts-ignore
  if (session.user.role !== Role.TEACHER && session.user.role !== Role.ADMIN) {
    redirect("/dashboard")
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-gray-900 text-white border-r p-4 shrink-0">
        <div className="font-bold text-xl mb-6 px-4 flex items-center justify-between">
            Teacher Mode
            <Link href="/dashboard">
                <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                    <ArrowLeft className="h-4 w-4" />
                </Button>
            </Link>
        </div>
        <nav className="space-y-2">
          <Link href="/teacher/courses">
            <Button variant="ghost" className="w-full justify-start hover:bg-gray-800 hover:text-white">
              <List className="mr-2 h-4 w-4" />
              Courses
            </Button>
          </Link>
          <Link href="/teacher/analytics">
             {/* Placeholder for future */}
            <Button variant="ghost" className="w-full justify-start hover:bg-gray-800 hover:text-white">
              <BarChart className="mr-2 h-4 w-4" />
              Analytics
            </Button>
          </Link>
        </nav>
      </aside>
      <main className="flex-1 p-8 bg-gray-50">
        {children}
      </main>
    </div>
  )
}
