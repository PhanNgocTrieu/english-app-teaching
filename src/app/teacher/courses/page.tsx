import { auth } from "@/auth"
import { db } from "@/lib/db"
import { redirect } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { PlusCircle } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default async function CoursesPage() {
  const session = await auth()
  
  if (!session?.user?.id) return redirect("/login")

  const courses = await db.course.findMany({
    where: {
      teacherId: session.user.id,
    },
    orderBy: {
      createdAt: 'desc',
    }
  })

  return (
    <div className="p-6">
        <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold">My Courses</h1>
            <Link href="/teacher/create">
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    New Course
                </Button>
            </Link>
        </div>

        {courses.length === 0 ? (
            <div className="text-center py-10">
                <p className="text-muted-foreground mb-4">You haven't created any courses yet.</p>
                <Link href="/teacher/create">
                    <Button variant="outline">Create your first course</Button>
                </Link>
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {courses.map((course) => (
                    <Card key={course.id}>
                        <CardHeader>
                            <CardTitle className="line-clamp-1">{course.title}</CardTitle>
                            <CardDescription>
                                {course.category}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                             <div className="text-sm font-medium">
                                {course.price === 0 ? "Free" : `$${course.price}`}
                             </div>
                             <div className="mt-2">
                                <Badge variant={course.published ? "default" : "secondary"}>
                                    {course.published ? "Published" : "Draft"}
                                </Badge>
                             </div>
                        </CardContent>
                        <CardFooter>
                            <Link href={`/teacher/courses/${course.id}`} className="w-full">
                                <Button variant="outline" className="w-full">
                                    Edit
                                </Button>
                            </Link>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        )}
    </div>
  )
}
