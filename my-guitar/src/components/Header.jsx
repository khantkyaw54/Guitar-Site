const links = [
    { label: "ホーム", href: "home" },
    { label: "ギターの種類", href: "types" },
    { label: "歴史", href: "history" },
    { label: "ギタリスト", href: "guitarists" },
];

export default function Header({ onNavigate }) {
    return (
        <header className="header header__inner">
            <a className="logo" href="#home" onClick={() => onNavigate("home")}>
                GUITAR <span>WORLD</span>
            </a>

            <nav className="nav" aria-label="メインナビゲーション">
                {links.map((link) => (
                    <a
                        key={link.href}
                        href={`#${link.href}`}
                        onClick={() => onNavigate(link.href)}
                    >
                        {link.label}
                    </a>
                ))}
            </nav>
        </header>
    );
}
