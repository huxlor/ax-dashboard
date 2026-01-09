import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact AX Dashboard",
    description: "Contact AX Dashboard Description",
}

export default function ContactPage() {
    return (
        <div>
            <main className="flex flex-col items-center justify-center h-screen">
                <h1 className="text-4xl font-bold">Contact</h1>
            </main>
        </div>
    )
}