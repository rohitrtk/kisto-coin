import { useTheme } from '@/context/ThemeProvider';
import { Button } from '@heroui/react';
import { Moon, Sun } from 'lucide-react';

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <Button
      onClick={toggleTheme}
      variant="ghost"
      className="rounded-full w-8 h-8 transition-colors ease-in-out text-muted hover:text-foreground"
    >
      {isDark ? <Sun /> : <Moon />}
    </Button>
  );
};

export default ThemeToggle;
