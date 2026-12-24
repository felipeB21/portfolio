'use client'

import { AnimatePresence, motion } from 'motion/react'
import Image from 'next/image'
import { useState } from 'react'
import MacIcon from '@/components/icons/mac'

export default function BootWallpaper() {
  const [loaded, setLoaded] = useState(false)
  const [visible, setVisible] = useState(true)

  return (
    <>
      <Image
        src="/mac-wallpaper.jpg"
        alt=""
        fill
        quality={100}
        sizes="(min-width: 1024px) 2048px, 200vw"
        preload
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className="-z-10 object-cover"
      />

      <AnimatePresence>
        {visible && (
          <motion.div
            role="status"
            aria-label="Loading"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-10 bg-black text-white"
          >
            <MacIcon className="size-16 fill-current" />
            <div className="h-1.5 w-40 overflow-hidden rounded-full bg-white/25">
              <motion.div
                className="h-full rounded-full bg-white"
                initial={{ width: '0%' }}
                animate={{ width: loaded ? '100%' : '90%' }}
                transition={{ duration: loaded ? 0.8 : 4, ease: 'easeOut' }}
                onAnimationComplete={() => loaded && setVisible(false)}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
