import Image from "next/image"
import Link from "next/link"

import { cn } from "@/lib/utils"

type LogoProps = {
    size?: "sm" | "md" | "lg"
    href?: string
    className?: string
}

const HEIGHTS = { sm: 28, md: 36, lg: 44 } as const

export const Logo = ({ size = "md", href = "/", className }: LogoProps) => {
    const height = HEIGHTS[size]
    return (
        <Link href={href} className={cn("inline-flex items-center", className)}>
            <Image
                src="/images/company/logo.webp"
                alt="Radian"
                width={Math.round(height * 3.2)}
                height={height}
                className="w-auto object-contain"
                style={{ height }}
                priority
            />
        </Link>
    )
}
