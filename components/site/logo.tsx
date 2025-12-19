import Link from 'next/link'
import Image from 'next/image'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center space-x-3 ${className}`}>
      <div className="relative w-14 h-14 overflow-hidden rounded-full">
        <Image 
          src="/logo_DivyaYatra.png" 
          alt="Divya Yatra Logo" 
          width={56}
          height={56}
          className="object-cover scale-100"
          priority
        />
      </div>
      <div className="flex flex-col">
        <span className="font-bold text-xl leading-tight text-foreground">Divya Yatra</span>
        <span className="text-xs text-muted-foreground">Sacred Journeys</span>
      </div>
    </Link>
  )
}
