import '@/shared/ui/Badge.css'

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info'

interface BadgeProps {
    children: string
    variant: BadgeVariant
}

export function Badge({ children, variant }: BadgeProps) {
    return <div className={`badge badge--${variant}`}>{children}</div>
}
