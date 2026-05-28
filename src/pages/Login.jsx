import { Navigate } from 'react-router-dom';
// Login tidak diperlukan untuk website marketing.
// Akses admin via /admin dengan password.
export default function Login() {
  return <Navigate to="/admin" replace />;
}
