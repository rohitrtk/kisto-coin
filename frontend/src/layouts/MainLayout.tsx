import { Outlet } from 'react-router';
import Navbar from '@/components/Navbar';
import { useTheme } from '@/context/ThemeProvider';

const MainLayout = () => {
  const { isDark } = useTheme();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(${isDark ? '#E5E7EB' : `#111111`} 1px, transparent 1px), 
            linear-gradient(90deg, ${isDark ? '#E5E7EB' : '#111111'} 1px, transparent 1px)`,
          backgroundSize: '20px 20px',
        }}
      />

      <Navbar />
      <main className="h-full max-w-6xl mx-auto px-6 pt-32 w-full relative overflow-hidden">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
