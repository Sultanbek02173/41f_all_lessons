import headerLogo from '../img/projeco-logo-black.svg';

const NAV_ITEMS = [
  { label: 'HOME', href: '#banner' },
  { label: 'ABOUT', href: '#stories' },
  { label: 'SERVICES', href: '#service' },
  { label: 'WORK', href: '#work' },
  { label: 'CONTACT', href: '#contact' }
];

export default function Header() {
  return (
    <header className="main-header">
        <div className="container row">
            <a href="#banner" className="header-logo-link">
                <img src={headerLogo} alt="Konstruct Logo" />
            </a>
            <nav className="header-nav">
                <ul className="nav-list">
                    {NAV_ITEMS.map((item, idx) => (
                        <li key={idx} className="nav-item">
                            <a href={item.href} className="nav-link">{item.label}</a>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    </header>
  );
}
