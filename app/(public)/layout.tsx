import React from "react";
import { Navbar } from "@/components/navbar/Navbar";
import Link from "next/link";
import { HomeIcon } from "@primer/octicons-react";

export default function PublicLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <React.Fragment>
            <header className="text-left font-bold p-5 bg-black text-white flex flex-row justify-between items-center">
                <Link href="/" className="flex flex-row gap-2 items-center">
                    <HomeIcon size={24} />
                    <span className="padding-top-2">
                        AX
                    </span>
                </Link>
                <Navbar />
            </header>
            <main>
                {children}
            </main>
            <footer className="text-center text-sm font-bold p-5 bg-black text-white">Lorem ipsum dolor sit amet</footer>
        </React.Fragment>
    )
}