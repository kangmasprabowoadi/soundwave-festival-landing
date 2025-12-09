import { MapPin, Utensils, Home, Music2, CircleParking, Info } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MapLocation {
  name: string;
  icon: typeof MapPin;
  color: string;
  top: string;
  left: string;
}

const locations: MapLocation[] = [
  { name: 'Main Stage', icon: Music2, color: 'text-pink-400', top: '25%', left: '50%' },
  { name: 'Beach Stage', icon: Music2, color: 'text-purple-400', top: '60%', left: '70%' },
  { name: 'Food Court', icon: Utensils, color: 'text-yellow-400', top: '40%', left: '25%' },
  { name: 'VIP Lounge', icon: Home, color: 'text-blue-400', top: '30%', left: '75%' },
  { name: 'Parking', icon: CircleParking, color: 'text-green-400', top: '80%', left: '30%' },
  { name: 'Information', icon: Info, color: 'text-orange-400', top: '50%', left: '45%' },
];

export function VenueMap() {
  return (
    <section className="py-20 px-4 bg-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl text-white mb-4">Venue Map</h2>
          <p className="text-gray-400 text-xl">Find your way around Golden Gate Park</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Map Visualization */}
          <div className="relative bg-gray-900 rounded-2xl overflow-hidden border border-gray-700 aspect-square">
            {/* Background */}
            <div className="absolute inset-0">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1763178466088-09e3678eb56b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwZmVzdGl2YWwlMjB2ZW51ZXxlbnwxfHx8fDE3NjUyNjI4NjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Festival venue"
                className="w-full h-full object-cover opacity-30"
              />
            </div>

            {/* Simplified Map Design */}
            <div className="absolute inset-0 p-8">
              {/* Entry point */}
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                <div className="bg-green-500 text-white px-4 py-2 rounded-full text-sm">
                  Main Entrance
                </div>
              </div>

              {/* Location markers */}
              {locations.map((location) => {
                const Icon = location.icon;
                return (
                  <div
                    key={location.name}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                    style={{ top: location.top, left: location.left }}
                  >
                    <div className={`${location.color} bg-gray-900/90 p-3 rounded-full border-2 border-current backdrop-blur-sm transition-transform group-hover:scale-110`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 bg-gray-900/90 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                      {location.name}
                    </div>
                  </div>
                );
              })}

              {/* Decorative paths */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                <path
                  d="M 50% 80% Q 50% 50%, 50% 25%"
                  stroke="white"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="5,5"
                />
                <path
                  d="M 50% 50% Q 60% 55%, 70% 60%"
                  stroke="white"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="5,5"
                />
                <path
                  d="M 50% 50% Q 35% 45%, 25% 40%"
                  stroke="white"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="5,5"
                />
              </svg>
            </div>
          </div>

          {/* Location Legend & Info */}
          <div>
            <div className="bg-gray-900 rounded-2xl p-8 border border-gray-700 mb-6">
              <h3 className="text-2xl text-white mb-6">Key Locations</h3>
              <div className="space-y-4">
                {locations.map((location) => {
                  const Icon = location.icon;
                  return (
                    <div key={location.name} className="flex items-center gap-4">
                      <div className={`${location.color} bg-gray-800 p-2 rounded-lg`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-gray-300">{location.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-gray-900 rounded-2xl p-8 border border-gray-700">
              <h3 className="text-2xl text-white mb-4">Getting There</h3>
              <div className="space-y-4 text-gray-300">
                <div>
                  <p className="text-white mb-2">Address:</p>
                  <p>Golden Gate Park<br />San Francisco, CA 94122</p>
                </div>
                <div>
                  <p className="text-white mb-2">Transportation:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Free shuttle from downtown SF</li>
                    <li>Bike parking available</li>
                    <li>Public transit: N-Judah, 5-Fulton</li>
                    <li>Rideshare drop-off zone</li>
                  </ul>
                </div>
                <div>
                  <p className="text-white mb-2">Gates Open:</p>
                  <p>3:00 PM daily</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
