interface NavItem {
    label: string;
    href: string;
}

interface DashboardHeaderProps {
    title: string;
    tagline: string;
    navItems: NavItem[];
}

export default function DashboardHeader({
    title,
    tagline,
    navItems,
}: DashboardHeaderProps) {
    return (
        <header className="dashboard-header">
            <div>
                <h1 className="header-title">{title}</h1>
                <p className="header-tagline">{tagline}</p>
            </div>

            <nav className="header-nav" aria-label="Dashboard navigation">
                {navItems.map((item) => (
                    <a
                        key={item.href}
                        className="nav-link"
                        href={item.href}
                    >
                        {item.label}
                    </a>
                ))}
            </nav>
        </header>
    );
}
