import { useCustomCursor } from './hooks/useCustomCursor';
import Home from './pages/Home';

export default function App() {
  const { dotRef, ringRef } = useCustomCursor();

  return (
    <>
      {/* Custom cursor — hidden on mobile */}
      <div ref={dotRef} className="cursor-dot hidden md:block" />
      <div ref={ringRef} className="cursor-ring hidden md:block" />

      <Home />
    </>
  );
}
