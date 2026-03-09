import { Route, Routes } from 'react-router';
import Home from '@/pages/Home';
import MainLayout from '@/layouts/MainLayout';
import Wallet from '@/pages/Wallet';
import ViewBlock from './pages/Home/ViewBlock';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path=":blockHeight" element={<ViewBlock />} />
        <Route path="wallet" element={<Wallet />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
