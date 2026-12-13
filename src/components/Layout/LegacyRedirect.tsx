import { Navigate, useLocation } from 'react-router-dom';
import { localizedPrefix } from '@/config/cardFirstSite';

/** Sends a retired address to the homepage, keeping the visitor's language prefix. */
const LegacyRedirect = () => {
  const { pathname } = useLocation();
  const prefix = localizedPrefix(pathname.split('/')[1] ?? '');
  return <Navigate to={`${prefix}/`} replace />;
};
export default LegacyRedirect;
