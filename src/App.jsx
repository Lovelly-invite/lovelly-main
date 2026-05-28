import { Toaster } from 'sonner';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClientInstance } from '@/lib/query-client';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import Layout from './components/Layout';
import Home from './pages/Home';
import Templates from './pages/Templates';
import Order from './pages/Order';
import Blog from './pages/Blog';
import About from './pages/About';
import Admin from './pages/Admin';

function App() {
  return (
    <QueryClientProvider client={queryClientInstance}>
      <Router>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/template" element={<Templates />} />
            <Route path="/pesan" element={<Order />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/tentang" element={<About />} />
            <Route path="/admin" element={<Admin />} />
          </Route>
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </Router>
      <Toaster richColors position="top-center" />
    </QueryClientProvider>
  );
}

export default App;
