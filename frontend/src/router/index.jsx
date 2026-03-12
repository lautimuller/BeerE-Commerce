import { createBrowserRouter } from 'react-router-dom';
import PLPPage   from '@pages/PLP/PLP.jsx';
import PDPPage   from '@pages/PDP/PDP.jsx';
import NotFound  from '@pages/NotFound/NotFound.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <PLPPage />,
  },
  {
    path: '/products',
    element: <PLPPage />,
  },
  {
    path: '/product/:slug',
    element: <PDPPage />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);

export default router;
