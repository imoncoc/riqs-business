import { Suspense } from 'react';
import { useRoutes } from 'react-router-dom';
import AppLayout from '@/app/components/AppLayout';
import LoadingSpinner from '@/app/components/LoadingSpinner';
import NotFoundPage from '@/app/components/NotFoundPage';
import { layoutRoutes } from '@/app/router/routes/route.config';

const AppRoutes = () => {
  const element = useRoutes([
    {
      element: <AppLayout />,
      children: [
        ...layoutRoutes.map(({ path, component: Page }) => ({
          path,
          element: (
            <Suspense fallback={<LoadingSpinner />}>
              <Page />
            </Suspense>
          ),
        })),
        { path: '*', element: <NotFoundPage /> },
      ],
    },
  ]);

  return element;
};

export default AppRoutes;
