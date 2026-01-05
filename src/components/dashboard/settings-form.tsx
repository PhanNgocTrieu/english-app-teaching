"use client"

import * as z from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useTransition, useState } from "react"
import { updateSettings } from "@/actions/settings"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from "sonner"
import { Role } from "@prisma/client"

// Duplicate schema for client usage or import from shared file
const SettingsSchema = z.object({
  name: z.string().min(1, "Name is required"),
  role: z.enum([Role.LEARNER, Role.TEACHER]),
})

interface SettingsFormProps {
  user: {
    name?: string | null
    email?: string | null
    role?: Role // Handle string/enum mismatch carefully
  }
}

export const SettingsForm = ({ user }: SettingsFormProps) => {
  const [error, setError] = useState<string | undefined>("")
  const [success, setSuccess] = useState<string | undefined>("")
  const [isPending, startTransition] = useTransition()

  // If user is admin, they shouldn't see role selector or it should be disabled/hidden
  const isAdmin = user.role === Role.ADMIN

  const form = useForm<z.infer<typeof SettingsSchema>>({
    resolver: zodResolver(SettingsSchema),
    defaultValues: {
      name: user.name || "",
      // @ts-ignore
      role: isAdmin ? Role.LEARNER : (user.role || Role.LEARNER), // Fallback
    },
  })

  const onSubmit = (values: z.infer<typeof SettingsSchema>) => {
    setError("")
    setSuccess("")

    startTransition(() => {
      updateSettings(values)
        .then((data) => {
          if (data.error) {
            setError(data.error)
            toast.error(data.error)
          }
          if (data.success) {
            setSuccess(data.success)
            toast.success(data.success)
          }
        })
        .catch(() => setError("Something went wrong!"))
    })
  }

  return (
    <Card className="max-w-[600px]">
      <CardHeader>
        <CardTitle>Profile Settings</CardTitle>
        <CardDescription>
          Manage your account settings and preferences.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4">
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="Email" value={user.email || ""} disabled />
                </FormControl>
                <FormDescription>
                  This is your contact email (cannot be changed).
                </FormDescription>
              </FormItem>

              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Your Name" disabled={isPending} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {!isAdmin && (
                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Role</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        disabled={isPending}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a role" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value={Role.LEARNER}>Learner - I want to study</SelectItem>
                          <SelectItem value={Role.TEACHER}>Teacher - I want to teach</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormDescription>
                        Select how you want to use the platform.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
              {isAdmin && (
                 <div className="text-sm text-yellow-600 bg-yellow-50 p-2 rounded">
                    You are an <strong>Admin</strong>. Role cannot be changed here.
                 </div>
              )}
            </div>

            {error && <div className="text-sm text-red-500">{error}</div>}
            {success && <div className="text-sm text-green-500">{success}</div>}

            <Button type="submit" disabled={isPending}>
              Save Changes
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
