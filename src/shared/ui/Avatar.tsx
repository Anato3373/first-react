import '@/shared/ui/Avatar.css'
import type { User } from '@/entities/user/model/types'

type AvatarSize = 'sm' | 'md' | 'lg'

interface AvatarProps {
    user: User
    size?: AvatarSize
}

export function Avatar({ user, size = 'md' }: AvatarProps) {
    const getInitials = () => {
        const initials = user.name
            .split(' ')
            .map((el) => el[0])
            .join('')

        return <div>{initials}</div>
    }

    return (
        <div className={`avatar avatar--${size}`}>
            {user.avatarUrl ? <img src={user.avatarUrl} alt={user.name} /> : getInitials()}
        </div>
    )
}
