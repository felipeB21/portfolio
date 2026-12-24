'use client'

import { motion, type PanInfo } from 'motion/react'
import { useRef, useState } from 'react'

type Item = { id: string; content: React.ReactNode; className?: string }

export default function SortableGrid({
  items,
  className,
  label,
}: {
  items: Item[]
  className: string
  label: string
}) {
  const [order, setOrder] = useState(() => items.map((item) => item.id))
  const nodes = useRef(new Map<string, HTMLLIElement>())
  const lastOver = useRef<string | null>(null)

  function handleDrag(id: string, { point }: PanInfo) {
    const x = point.x - window.scrollX
    const y = point.y - window.scrollY

    const over = order.find((other) => {
      const rect = nodes.current.get(other)?.getBoundingClientRect()
      return (
        other !== id &&
        rect &&
        x >= rect.left &&
        x <= rect.right &&
        y >= rect.top &&
        y <= rect.bottom
      )
    })

    if (over === lastOver.current) return
    lastOver.current = over ?? null
    if (!over) return

    setOrder((current) => {
      const next = current.filter((other) => other !== id)
      next.splice(current.indexOf(over), 0, id)
      return next
    })
  }

  return (
    <ul aria-label={label} className={className}>
      {order.map((id) => {
        const item = items.find((entry) => entry.id === id)!

        return (
          <motion.li
            key={id}
            ref={(node) => {
              if (node) nodes.current.set(id, node)
              else nodes.current.delete(id)
            }}
            layout
            drag
            dragSnapToOrigin
            dragMomentum={false}
            onDrag={(_, info) => handleDrag(id, info)}
            onDragEnd={() => (lastOver.current = null)}
            whileDrag={{ scale: 1.08, zIndex: 20 }}
            transition={{ type: 'spring', stiffness: 450, damping: 35 }}
            className={`touch-none cursor-grab select-none active:cursor-grabbing ${item.className ?? ''}`}
          >
            {item.content}
          </motion.li>
        )
      })}
    </ul>
  )
}
