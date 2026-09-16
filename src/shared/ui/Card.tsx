import type { ReactNode } from 'react'

type ComponentType = 'div' | 'article' | 'section'

interface CardProps {
    children: ReactNode
    className?: string
    as?: ComponentType
}

export function Card({ children, className, as = 'div' }: CardProps) {
    const Component = as
    return <Component className={className}>{children}</Component>
}
