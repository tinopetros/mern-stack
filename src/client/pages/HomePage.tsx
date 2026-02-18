import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function HomePage() {
    const [count, setCount] = useState(0)
    return (
        <main>
        <h1>Home</h1>
        <div>
            <Button className="underline" onClick={() => setCount((count) => count + 1)}>
            count is {count}
            </Button>
        </div>
        </main>
    )
}