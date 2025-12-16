import { cn } from "@/lib/utils"

// Skeleton loader component
export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md bg-white/10",
        className
      )}
      {...props}
    />
  )
}

// Loading spinner component
export function Spinner({ 
  size = 24, 
  className = "" 
}: { 
  size?: number
  className?: string 
}) {
  return (
    <div
      className={cn(
        "animate-spin rounded-full border-2 border-white/20 border-t-[#9ae600]",
        className
      )}
      style={{ width: size, height: size }}
    />
  )
}

// Card skeleton for tech stack and services
export function CardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-3xl glass-border bg-[#1A1F3A]/60 p-6", className)}>
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Skeleton className="h-10 w-10 rounded-xl" />
          <Skeleton className="h-6 w-32" />
        </div>
        <Skeleton className="h-4 w-full" />
        <div className="flex gap-2">
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-14 rounded-full" />
        </div>
      </div>
    </div>
  )
}

// Hero section skeleton
export function HeroSkeleton() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center py-14 sm:py-20">
          <div className="text-center space-y-4">
            <Skeleton className="h-16 w-96 mx-auto" />
            <Skeleton className="h-16 w-80 mx-auto" />
            <Skeleton className="h-16 w-72 mx-auto" />
          </div>
          <Skeleton className="h-6 w-96 mt-6" />
          <div className="mt-8 flex gap-4">
            <Skeleton className="h-12 w-32 rounded-full" />
            <Skeleton className="h-12 w-40 rounded-full" />
          </div>
          <div className="mt-10 grid w-full gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {Array.from({ length: 5 }).map((_, i) => (
              <CardSkeleton key={i} className="p-4" />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// Services section skeleton
export function ServicesSkeleton() {
  return (
    <section className="container mx-auto px-4 py-16 sm:py-20">
      <div className="text-center mb-12">
        <Skeleton className="h-6 w-24 mx-auto mb-4 rounded-full" />
        <Skeleton className="h-12 w-64 mx-auto mb-4" />
        <Skeleton className="h-6 w-96 mx-auto" />
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    </section>
  )
}