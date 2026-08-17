import type React from 'react'

interface WelcomProps {
    name: string
}

export const Welcome: React.FC<WelcomProps> = ({ name }) => {
    return (
        <>
            <div className="welcome">Добро пожаловать, {name}!</div>
        </>
    )
}
