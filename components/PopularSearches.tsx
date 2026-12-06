import Link from 'next/link';

interface SearchLink {
  label: string;
  href: string;
}

interface SearchCategory {
  title: string;
  links: SearchLink[];
}

const POPULAR_SEARCH_CATEGORIES: SearchCategory[] = [
  {
    title: 'Popular One-Way Taxi Routes',
    links: [
      { label: 'Korba to Raipur One Way Taxi', href: '/one-way-taxi/korba-to-raipur' },
      { label: 'Raipur to Korba Taxi', href: '/one-way-taxi/raipur-to-korba' },
      { label: 'Bilaspur to Raipur One Way Taxi', href: '/one-way-taxi/bilaspur-to-raipur' },
      { label: 'Raipur to Bilaspur Cab', href: '/one-way-taxi/raipur-to-bilaspur' },
      { label: 'Bilaspur to Korba One Way Taxi', href: '/one-way-taxi/bilaspur-to-korba' },
      { label: 'Korba to Bilaspur Cab', href: '/one-way-taxi/korba-to-bilaspur' },
      { label: 'Jagdalpur to Raipur One Way Taxi', href: '/one-way-taxi/jagdalpur-to-raipur' },
      { label: 'Raipur to Ambikapur Cab', href: '/one-way-taxi/raipur-to-ambikapur' },
    ],
  },
  {
    title: 'Airport Transfer Cabs',
    links: [
      { label: 'Korba to Raipur Airport Taxi', href: '/airport-taxi/korba-to-raipur-airport' },
      { label: 'Raipur Airport to Korba Cab', href: '/airport-taxi/raipur-airport-to-korba' },
      { label: 'Bilaspur to Raipur Airport Cab', href: '/airport-taxi/bilaspur-to-raipur-airport' },
      { label: 'Raipur Airport to Bilaspur Cab', href: '/airport-taxi/raipur-airport-to-bilaspur' },
      { label: 'Durg & Bhilai to Raipur Airport Taxi', href: '/airport-taxi/bhilai-to-raipur-airport' },
      { label: 'Raigarh to Jharsuguda Airport Cab', href: '/airport-taxi/raigarh-to-jharsuguda-airport' },
      { label: 'Korba to Chakarbhata Airport Taxi', href: '/airport-taxi/korba-to-chakarbhata-airport' },
    ],
  },
  {
    title: 'City Car Rental & Local Taxi',
    links: [
      { label: 'Taxi Service & Car Rental in Korba', href: '/car-rental/korba' },
      { label: 'Cab Service in Raipur', href: '/car-rental/raipur' },
      { label: 'Taxi Service in Bilaspur', href: '/car-rental/bilaspur' },
      { label: 'Cab Service in Raigarh', href: '/car-rental/raigarh' },
      { label: 'Taxi Service in Ambikapur', href: '/car-rental/ambikapur' },
      { label: 'Cab Service in Jagdalpur', href: '/car-rental/jagdalpur' },
      { label: 'Taxi Service in Durg Bhilai', href: '/car-rental/durg' },
    ],
  },
  {
    title: 'Outstation, Mainpat & Tour Routes',
    links: [
      { label: 'Korba to Mainpat Cab & Distance', href: '/cab-service/korba-to-mainpat' },
      { label: 'Raigarh to Mainpat Taxi Service', href: '/cab-service/raigarh-to-mainpat' },
      { label: 'Bhilai & Durg to Mainpat Cab', href: '/cab-service/bhilai-to-mainpat' },
      { label: 'Ambikapur to Mainpat Taxi Fare', href: '/cab-service/ambikapur-to-mainpat' },
      { label: 'Korba to Dipka & Katghora Cab', href: '/cab-service/korba-to-dipka' },
      { label: 'Bilaspur to Bhoramdeo Mandir Taxi', href: '/cab-service/bilaspur-to-bhoramdeo' },
      { label: 'Korba to Amarkantak Cab Booking', href: '/cab-service/korba-to-amarkantak' },
      { label: 'Corporate & Outstation Cabs', href: '/outstation-cabs' },
    ],
  },
];

export default function PopularSearches() {
  return (
    <section
      aria-labelledby="popular-searches-heading"
      className="bg-slate-50 border-t border-slate-200 py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h2
            id="popular-searches-heading"
            className="text-xl sm:text-2xl font-bold text-slate-900"
          >
            Our customers reach us with these
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Quick access to popular one-way cabs, airport transfers, local rentals, and outstation routes across Chhattisgarh.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {POPULAR_SEARCH_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-600 mb-3">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.links.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="inline-flex items-center px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-slate-100 text-slate-700 hover:bg-amber-50 hover:text-amber-700 hover:border-amber-300 border border-transparent transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}