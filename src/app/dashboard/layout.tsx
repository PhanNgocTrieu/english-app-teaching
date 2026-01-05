import { auth } from "@/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { User, BookOpen, Settings, LogOut, Home, GraduationCap } from "lucide-react"
import { Role } from "@prisma/client"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  if (!session) {
    redirect("/login")
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-gray-100 border-r p-4 shrink-0">
        <div className="font-bold text-xl mb-6 px-4">English Mastery</div>
        <nav className="space-y-2">
          <Link href="/">
            <Button variant="ghost" className="w-full justify-start">
              <Home className="mr-2 h-4 w-4" />
              Home Page
            </Button>
          </Link>
          
          <div className="pt-4 pb-2">
             <h4 className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
               Student
             </h4>
          </div>

          <Link href="/dashboard">
            <Button variant="ghost" className="w-full justify-start">
              <User className="mr-2 h-4 w-4" />
              Overview
            </Button>
          </Link>
          <Link href="/dashboard/courses">
            <Button variant="ghost" className="w-full justify-start">
              <BookOpen className="mr-2 h-4 w-4" />
              My Courses
            </Button>
          </Link>
          <Link href="/dashboard/settings">
            <Button variant="ghost" className="w-full justify-start">
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </Button>
          </Link>

          {/* @ts-ignore */}
          {(session.user?.role === Role.TEACHER || session.user?.role === Role.ADMIN) && (
            <>
              <div className="pt-4 pb-2">
                <h4 className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Teacher
                </h4>
              </div>
              <Link href="/teacher/courses">
                <Button variant="ghost" className="w-full justify-start text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50">
                  <GraduationCap className="mr-2 h-4 w-4" />
                  Teacher Mode
                </Button>
              </Link>
            </>
          )}
        </nav>
      </aside>
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  )
}
