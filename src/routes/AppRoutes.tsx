import { Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import { MessageSearchPage } from '@pages/MessageSearchPage/MessageSearchPage';
import { ROUTE_PATHS } from './routePaths';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path={ROUTE_PATHS.home} element={<Navigate to={ROUTE_PATHS.messageSearch} replace />} />
        <Route path={ROUTE_PATHS.messageSearch} element={<MessageSearchPage />} />
      </Route>
    </Routes>
  );
}
