"use client";

import Link from "next/link";
import styles from "./ActiveLink.module.css";
import { usePathname } from "next/navigation";


export const ActiveLink = ({ href, label }: { href: string, label: string }) => {
    const pathname = usePathname();
    const isActive = pathname === href;
    return (
        <li key={href} className="text-white text-sm">
            <Link href={href} className={`${styles.link} ${isActive ? styles['active-link'] : ''}`}>{label}</Link>
        </li>
    )
};