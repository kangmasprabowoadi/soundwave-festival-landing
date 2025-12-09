import { Hero } from './components/Hero';
import { Lineup } from './components/Lineup';
import { Tickets } from './components/Tickets';
import { VenueMap } from './components/VenueMap';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-900">
      <Hero />
      <Lineup />
      <Tickets />
      <VenueMap />
      <Footer />
    </div>
  );
}
