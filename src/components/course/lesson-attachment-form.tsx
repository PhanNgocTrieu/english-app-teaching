"use client"

import * as z from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Pencil, File, PlusCircle, Loader2, X } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { updateLesson } from "@/actions/lesson-update" // We might need a separate action if attachments are a separate model.
// Schema check: Does Lesson have attachments?
// Prisma schema: Lesson model has `contentUrl`, `contentText`. No separate `attachments` relation seen in the file I viewed earlier.
// Let me double check schema.
// If no attachment model, I might just repurpose `contentUrl` or `resources`?
// The user asked for "Attachments".
// I'll assume for now I should create an Attachment model or use a JSON field?
// Let's re-read schema first.
