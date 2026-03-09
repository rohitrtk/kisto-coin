import { Blocks, Wallet } from 'lucide-react';
import logo from '@/assets/logo2.png';
import { Link, useLocation } from 'react-router';
import { linkVariants } from '@heroui/react';
import TransactionModal from './TransactionModal';
import SettingsModal from './SettingsModal';
import ThemeToggle from './ThemeToggle';

const items = [
  { name: 'Blockchain', href: '/', icon: <Blocks size={18} /> },
  { name: 'Wallet', href: '/wallet', icon: <Wallet size={18} /> },
];

const Navbar = () => {
  const location = useLocation();

  const slots = linkVariants();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-sm shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-0 flex items-center justify-between">
        <div className="flex items-center gap-3 bg-background/10">
          <img
            src={logo}
            alt="Kisto Coin Logo"
            className="min-w-40 w-40 h-20 p-1"
          />
        </div>
        <div className="flex items-center gap-5">
          {items.map(({ name, href, icon }) => {
            const active =
              href.length > 1
                ? location.pathname.startsWith(href)
                : location.pathname === href;
            return (
              <Link
                key={name}
                to={href}
                className={`${slots.base()} flex items-center gap-1 text-lg transition-colors ease-in-out ${active ? 'text-accent' : 'text-muted hover:text-foreground'} no-underline`}
              >
                {icon}
                {name}
              </Link>
            );
          })}
          <div className="flex items-center gap-1">
            <TransactionModal />
            <SettingsModal />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
