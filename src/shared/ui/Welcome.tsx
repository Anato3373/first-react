interface WelcomeProps {
    name: string
}

export function Welcome({ name }: WelcomeProps) {
    return <div className="welcome">Добро пожаловать, {name}!</div>
}
