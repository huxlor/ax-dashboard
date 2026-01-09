import { ActiveLink } from "../activeLink/ActiveLink";

const  navItems: NavItem[] = [
    {
        label: "Pricing",
        href: "/pricing",
    },
    {
        label: "Contact",
        href: "/contact",
    },
    {
        label: "About",
        href: "/about",
    },
];

interface NavItem {
    label: string;
    href: string;
}

export const Navbar = () => {
  return (
    <nav className="flex flex-row gap-4 items-center">
        <ul className="flex flex-row gap-4">
            {
                navItems.map(({ label, href }) => (
                    <ActiveLink key={href} href={href} label={label} />
                ))
            }
        </ul>
    </nav>
  )
}
