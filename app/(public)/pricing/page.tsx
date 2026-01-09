import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Pricing AX Dashboard",
    description: "Pricing AX Dashboard Description",
}

export default function PricingPage() {
    return (
        <div>
            <main className="flex flex-col items-center justify-center h-screen">
                <h1 className="text-4xl font-bold">Pricing</h1>
            </main>
        </div>
    )
}