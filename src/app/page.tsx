import { Button } from "@/components/ui/button"
import Link from "next/link"
import { auth, signOut } from "@/auth"

export default async function Home() {
  const session = await auth()

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-14 flex items-center border-b">
        <Link className="flex items-center justify-center font-bold text-xl" href="/">
          English Mastery
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
          {session ? (
            <>
              <span className="text-sm font-medium">Hello, {session.user?.name || session.user?.email}</span>
              <Link className="text-sm font-medium hover:underline underline-offset-4" href="/dashboard">
                Dashboard
              </Link>
              <form
                action={async () => {
                  "use server"
                  await signOut()
                }}
              >
                <Button variant="ghost" size="sm" type="submit">Sign Out</Button>
              </form>
            </>
          ) : (
            <>
              <Link className="text-sm font-medium hover:underline underline-offset-4" href="/login">
                Login
              </Link>
              <Link className="text-sm font-medium hover:underline underline-offset-4" href="/register">
                Register
              </Link>
            </>
          )}
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-white">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Master English with Confidence
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                  Comprehensive courses, interactive lessons, and AI-powered practice tools for Learners and Teachers.
                </p>
              </div>
              <div className="space-x-4">
                {session ? (
                  <Link href="/dashboard">
                    <Button size="lg">Go to Dashboard</Button>
                  </Link>
                ) : (
                  <Link href="/register">
                    <Button size="lg">Get Started</Button>
                  </Link>
                )}
                <Link href="/courses">
                  <Button variant="outline" size="lg">Browse Courses</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-gray-500 dark:text-gray-400">© 2024 English Mastery. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  )
}
