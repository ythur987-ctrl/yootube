"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MoreVertical } from "lucide-react"
import { useRouter } from "next/navigation"

interface VideoCardProps {
  id: number
  title: string
  channel: string
  views: string
  time: string
  duration: string
  thumbnail: string
  verified?: boolean
  index?: number
}

export function AnimatedVideoCard({
  id,
  title,
  channel,
  views,
  time,
  duration,
  thumbnail,
  verified = false,
  index = 0
}: VideoCardProps) {
  const router = useRouter()

  const handleClick = () => {
    router.push(`/video/${id}`)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.3, 
        delay: index * 0.1,
        ease: "easeOut"
      }}
      whileHover={{ 
        scale: 1.02,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.98 }}
    >
      <Card
        className="group flex gap-2 border-0 bg-transparent p-0 shadow-none transition-all duration-300 hover:bg-accent/50 cursor-pointer"
        onClick={handleClick}
      >
        <motion.div 
          className="relative aspect-video w-40 flex-shrink-0 overflow-hidden rounded-lg"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          <img 
            src={thumbnail || "/placeholder.svg"} 
            alt={title} 
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110" 
          />
          <motion.div 
            className="absolute bottom-1 right-1 rounded bg-black/80 px-1 py-0.5 text-xs font-semibold text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {duration}
          </motion.div>
        </motion.div>
        
        <div className="flex flex-1 flex-col gap-1 py-1">
          <motion.h3 
            className="line-clamp-2 text-sm font-semibold leading-tight text-balance"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            {title}
          </motion.h3>
          
          <motion.div 
            className="flex flex-col gap-0.5 text-xs text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
          >
            <div className="flex items-center gap-1">
              <span>{channel}</span>
              {verified && (
                <motion.svg 
                  className="h-3 w-3" 
                  viewBox="0 0 24 24" 
                  fill="currentColor"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zM9.8 17.3l-4.2-4.1L7 11.8l2.8 2.7L17 7.4l1.4 1.4-8.6 8.5z" />
                </motion.svg>
              )}
            </div>
            <div>
              {views} • {time}
            </div>
          </motion.div>
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </motion.div>
      </Card>
    </motion.div>
  )
}
