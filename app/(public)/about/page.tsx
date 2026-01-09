import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About AX Dashboard",
  description: "About AX Dashboard Description",
};

export default function AboutPage() {
  return (
    <div>
      <main className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold">About</h1>
      </main>
    </div>
  )
}