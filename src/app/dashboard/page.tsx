import { auth } from "@/auth"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default async function DashboardPage() {
  const session = await auth()

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Welcome back!</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              You are logged in as <strong>{session?.user?.name}</strong>.
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Role: {session?.user?.role || "Learner"}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
