import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const STUDIO_IMG = 'https://media.base44.com/images/public/6a16be2df22b70d3e964ac2b/c014dfe65_generated_c5d39dff.png';

export default function Layout() {
  return (
    <div className="font-body min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer studioImage={STUDIO_IMG} />
    </div>
  );
}