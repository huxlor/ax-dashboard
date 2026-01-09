import Link from "next/link";

export default function Home() {
  return (
    <div>
      <main className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold">Home</h1>
      <Link href="/about" className="text-blue-500">About</Link>      </main>
    </div>
  );
}
