import { auth } from "@/auth"
import { db } from "@/lib/db"
import { SettingsForm } from "@/components/dashboard/settings-form"
import { redirect } from "next/navigation"

export default async function SettingsPage() {
  const session = await auth()
  
  if (!session?.user?.id) {
    redirect("/login")
  }

  // Fetch fresh user data from DB to get latest role
  const user = await db.user.findUnique({
    where: { id: session.user.id }
  })

  if (!user) {
    redirect("/login")
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Settings</h1>
      <SettingsForm user={user} />
    </div>
  )
}
