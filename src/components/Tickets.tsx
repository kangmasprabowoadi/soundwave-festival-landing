import { Check, Star, Sparkles } from 'lucide-react';

interface TicketTier {
  name: string;
  price: number;
  icon: typeof Star;
  color: string;
  features: string[];
  popular?: boolean;
}

const ticketTiers: TicketTier[] = [
  {
    name: 'General Admission',
    price: 299,
    icon: Star,
    color: 'from-gray-500 to-gray-600',
    features: [
      '3-Day Festival Access',
      'General Admission Areas',
      'Access to All Stages',
      'Food & Beverage Vendors',
      'Merchandise Stands',
    ],
  },
  {
    name: 'VIP Experience',
    price: 599,
    icon: Sparkles,
    color: 'from-pink-500 to-purple-500',
    popular: true,
    features: [
      'Everything in General Admission',
      'VIP Viewing Areas',
      'Exclusive VIP Lounge',
      'Complimentary Drinks',
      'Private Restrooms',
      'Express Entry Lane',
      'Commemorative Laminate',
    ],
  },
  {
    name: 'Platinum Pass',
    price: 1299,
    icon: Sparkles,
    color: 'from-yellow-500 to-orange-500',
    features: [
      'Everything in VIP Experience',
      'Side-Stage Viewing Platform',
      'Meet & Greet Opportunities',
      'Premium Parking Pass',
      'Luxury Gift Bag',
      'Backstage Tour',
      'Exclusive Photo Opportunities',
      'Concierge Service',
    ],
  },
];

export function Tickets() {
  return (
    <section id="tickets" className="py-20 px-4 bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl text-white mb-4">Tickets</h2>
          <p className="text-gray-400 text-xl">Choose your festival experience</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {ticketTiers.map((tier) => {
            const Icon = tier.icon;
            return (
              <div
                key={tier.name}
                className={`relative rounded-2xl overflow-hidden ${
                  tier.popular ? 'md:-translate-y-4' : ''
                }`}
              >
                {tier.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-center py-2 text-sm">
                    Most Popular
                  </div>
                )}
                
                <div className="bg-gray-800 border border-gray-700 p-8 h-full flex flex-col">
                  <div className={`bg-gradient-to-r ${tier.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${tier.popular ? 'mt-6' : ''}`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <h3 className="text-2xl text-white mb-2">{tier.name}</h3>
                  
                  <div className="mb-6">
                    <span className="text-5xl text-white">${tier.price}</span>
                    <span className="text-gray-400"> / 3 days</span>
                  </div>

                  <ul className="space-y-3 mb-8 flex-grow">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-gray-300">
                        <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`w-full py-3 rounded-lg transition-all ${
                      tier.popular
                        ? 'bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white'
                        : 'bg-gray-700 hover:bg-gray-600 text-white'
                    }`}
                  >
                    Select Ticket
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-400">
            All ticket sales are final. No refunds or exchanges. Must be 18+ to attend.
          </p>
        </div>
      </div>
    </section>
  );
}
