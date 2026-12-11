import Starfield from '../Starfield';
import SmoothScroll from '../SmoothScroll';
import Navbar from './Navbar';
import Footer from './Footer';

function Layout({ children }) {
  return (
    <div className="relative left-1/2 w-screen -translate-x-1/2 flex-1 flex flex-col min-h-screen bg-bg text-fg font-sans selection:bg-fg selection:text-bg">
      <Starfield />
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <span className="absolute w-3 h-3 border-accent/60 pointer-events-none top-3 left-3 border-t border-l" />
        <span className="absolute w-3 h-3 border-accent/60 pointer-events-none top-3 right-3 border-t border-r" />
        <span className="absolute w-3 h-3 border-accent/60 pointer-events-none bottom-3 left-3 border-b border-l" />
        <span className="absolute w-3 h-3 border-accent/60 pointer-events-none bottom-3 right-3 border-b border-r" />
        <span className="absolute inset-y-0 left-1/2 hidden md:block w-[860px] -translate-x-1/2 border-l border-r border-dashed border-border" />
        <span className="absolute inset-y-0 left-1/2 hidden md:block w-[852px] -translate-x-1/2 border-l border-r border-dashed border-border" />
        <span className="absolute top-3 left-7 font-mono text-[0.6rem] tracking-widest text-dim hidden sm:block">
          v01
        </span>
        <span className="absolute bottom-3 right-7 font-mono text-[0.6rem] tracking-widest text-dim hidden sm:block">
          EOF
        </span>
      </div>
      <SmoothScroll>
        <Navbar />
        <main className="flex-1 w-full max-w-[860px] mx-auto px-5 sm:px-6 pt-14 pb-20">
          {children}
        </main>
        <Footer />
      </SmoothScroll>
    </div>
  );
}

export default Layout;
