import { Music2 } from 'lucide-react';

interface Artist {
  name: string;
  time: string;
  stage: string;
  isHeadliner?: boolean;
}

const schedule: Record<string, Artist[]> = {
  'Friday, June 20': [
    { name: 'The Midnight Riders', time: '9:00 PM - 11:00 PM', stage: 'Main Stage', isHeadliner: true },
    { name: 'Electric Dreams', time: '7:00 PM - 8:30 PM', stage: 'Main Stage' },
    { name: 'Luna & The Stars', time: '5:00 PM - 6:30 PM', stage: 'Main Stage' },
    { name: 'Bass Collective', time: '8:00 PM - 9:30 PM', stage: 'Beach Stage' },
    { name: 'Indie Waves', time: '6:00 PM - 7:30 PM', stage: 'Beach Stage' },
    { name: 'DJ Sunset', time: '4:00 PM - 5:30 PM', stage: 'Beach Stage' },
  ],
  'Saturday, June 21': [
    { name: 'Neon Pulse', time: '9:30 PM - 11:30 PM', stage: 'Main Stage', isHeadliner: true },
    { name: 'The Echoes', time: '7:30 PM - 9:00 PM', stage: 'Main Stage' },
    { name: 'Aurora Rising', time: '5:30 PM - 7:00 PM', stage: 'Main Stage' },
    { name: 'Rhythm Nation', time: '8:30 PM - 10:00 PM', stage: 'Beach Stage' },
    { name: 'Soul Revival', time: '6:30 PM - 8:00 PM', stage: 'Beach Stage' },
    { name: 'Acoustic Hearts', time: '4:30 PM - 6:00 PM', stage: 'Beach Stage' },
  ],
  'Sunday, June 22': [
    { name: 'Cosmic Journey', time: '9:00 PM - 11:00 PM', stage: 'Main Stage', isHeadliner: true },
    { name: 'Starlight Symphony', time: '7:00 PM - 8:30 PM', stage: 'Main Stage' },
    { name: 'The Wanderers', time: '5:00 PM - 6:30 PM', stage: 'Main Stage' },
    { name: 'Groove Machine', time: '8:00 PM - 9:30 PM', stage: 'Beach Stage' },
    { name: 'Velvet Sound', time: '6:00 PM - 7:30 PM', stage: 'Beach Stage' },
    { name: 'Morning After', time: '4:00 PM - 5:30 PM', stage: 'Beach Stage' },
  ],
};

export function Lineup() {
  return (
    <section id="lineup" className="py-20 px-4 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl text-white mb-4">Lineup</h2>
          <p className="text-gray-400 text-xl">Three days of incredible music</p>
        </div>

        <div className="space-y-12">
          {Object.entries(schedule).map(([day, artists]) => (
            <div key={day} className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
              <h3 className="text-3xl text-white mb-6">{day}</h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                {/* Main Stage */}
                <div>
                  <div className="flex items-center gap-2 mb-4 text-pink-400">
                    <Music2 className="w-5 h-5" />
                    <span>Main Stage</span>
                  </div>
                  <div className="space-y-3">
                    {artists
                      .filter((artist) => artist.stage === 'Main Stage')
                      .map((artist) => (
                        <div
                          key={artist.name}
                          className={`p-4 rounded-lg ${
                            artist.isHeadliner
                              ? 'bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/50'
                              : 'bg-gray-700/50'
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <h4
                                className={`${
                                  artist.isHeadliner ? 'text-xl text-pink-300' : 'text-white'
                                }`}
                              >
                                {artist.name}
                              </h4>
                              <p className="text-gray-400 text-sm">{artist.time}</p>
                            </div>
                            {artist.isHeadliner && (
                              <span className="bg-pink-500/20 text-pink-300 text-xs px-2 py-1 rounded-full">
                                Headliner
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Beach Stage */}
                <div>
                  <div className="flex items-center gap-2 mb-4 text-purple-400">
                    <Music2 className="w-5 h-5" />
                    <span>Beach Stage</span>
                  </div>
                  <div className="space-y-3">
                    {artists
                      .filter((artist) => artist.stage === 'Beach Stage')
                      .map((artist) => (
                        <div
                          key={artist.name}
                          className="p-4 rounded-lg bg-gray-700/50"
                        >
                          <h4 className="text-white">{artist.name}</h4>
                          <p className="text-gray-400 text-sm">{artist.time}</p>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
