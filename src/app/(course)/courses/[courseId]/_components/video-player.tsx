"use client"

import ReactPlayer from "react-player"
import { useState, useEffect } from "react"
import { Loader2, Lock } from "lucide-react"

interface VideoPlayerProps {
  url: string;
  title: string;
  isLocked?: boolean;
}

export const VideoPlayer = ({
  url,
  title,
  isLocked = false
}: VideoPlayerProps) => {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) {
     return (
         <div className="aspect-video bg-slate-800 flex items-center justify-center">
             <Loader2 className="h-8 w-8 animate-spin text-white" />
         </div>
     )
  }

  if (isLocked) {
      return (
          <div className="aspect-video bg-slate-900 flex flex-col items-center justify-center text-white gap-y-4">
              <Lock className="h-8 w-8" />
              <p className="text-sm">This lesson is locked.</p>
          </div>
      )
  }

  return (
    <div className="relative aspect-video">
      <ReactPlayer
        url={url}
        width="100%"
        height="100%"
        controls={true}
        // light={true} // Optional: showing thumbnail first
      />
    </div>
  )
}
