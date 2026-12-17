import { useEffect, useState } from 'react'
import Magnet from './Magnet'

export default function MagneticButton({
  as = 'button',
  href,
  type = 'button',
  onClick,
  className = '',
  children,
  padding = 65,
  magnetStrength = 3.8,
  maxOffset = 10,
  tilt = 3,
  scale = 1.02,
  ...rest
}) {
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(pointer: coarse)')
    const sync = () => setIsTouch(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const content =
    as === 'a' ? (
      <a href={href} onClick={onClick} className={`group ${className}`} {...rest}>
        {children}
      </a>
    ) : (
      <button type={type} onClick={onClick} className={`group ${className}`} {...rest}>
        {children}
      </button>
    )

  return (
    <Magnet
      padding={padding}
      magnetStrength={magnetStrength}
      maxOffset={maxOffset}
      tilt={tilt}
      scale={scale}
      disabled={isTouch}
      spring={{ stiffness: 185, damping: 18, mass: 1 }}
    >
      {content}
    </Magnet>
  )
}
