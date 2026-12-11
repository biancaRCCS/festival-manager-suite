import { Link } from "wouter"
import { cn } from "@/lib/utils"

export function PublicLayout({
  children,
  title,
  subtitle,
  containerClassName,
  headerClassName,
  logoSrc,
  logoAlt,
  logoClassName,
  brandLabel,
  titleClassName,
  beforeTitle,
  footer,
}: {
  children: React.ReactNode
  title: string
  subtitle?: string
  containerClassName?: string
  headerClassName?: string
  logoSrc?: string
  logoAlt?: string
  logoClassName?: string
  brandLabel?: string
  titleClassName?: string
  beforeTitle?: React.ReactNode
  footer?: React.ReactNode
}) {
  const defaultLogoSrc = `${import.meta.env.BASE_URL.replace(/\/$/, "")}/festival-dancers-navy@120.png`

  return (
    <div className={cn("min-h-screen bg-background flex flex-col font-sans", containerClassName)}>
      {/* Navy header bar — matches RCCS */}
      <header className="w-full shadow-md bg-sidebar-accent-border">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer">
              <img
                src={logoSrc ?? defaultLogoSrc}
                alt={logoAlt ?? "Romanian Festival – dancing figures logo"}
                className={cn("h-10 w-auto", logoClassName)}
              />
              <span className="font-serif font-bold text-lg text-white hidden sm:block tracking-wide">
                {brandLabel ?? "Romanian Festival"}
              </span>
            </div>
          </Link>
          <Link href="/">
            <button className="text-sm font-medium text-white/80 hover:text-white transition-colors uppercase tracking-wider">
              Back to Home
            </button>
          </Link>
        </div>
      </header>
      <div className="flex-1 flex flex-col items-center py-12 px-4">
        <div className="w-full max-w-2xl">
          {/* Page title */}
          <div className="mb-10">
            {beforeTitle}
            <h1 className={cn("font-serif text-4xl md:text-5xl text-secondary font-bold mb-1 leading-tight section-underline", titleClassName)}>
              {title}
            </h1>
            {subtitle && (
              <p className="mt-5 text-base text-muted-foreground">{subtitle}</p>
            )}
          </div>
          {children}
        </div>
      </div>
      {footer}
    </div>
  );
}
