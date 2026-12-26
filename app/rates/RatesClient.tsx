"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { locations } from "@/data/locations";

export default function Rates() {
  const rateCategories = [
    {
      title: "Category A",
      rates: [
        { location: "Acton", sedan: 110, suv: 130 },
        { location: "Airport Hotel Area", sedan: 60, suv: 85 },
        { location: "Ajax", sedan: 100, suv: 120 },
        { location: "Alliston", sedan: 140, suv: 160 },
        { location: "Ancaster", sedan: 125, suv: 145 },
        { location: "Angus", sedan: 175, suv: 195 },
        { location: "Ashburn", sedan: 130, suv: 145 },
        { location: "Aurora", sedan: 100, suv: 120 },
      ],
    },

    {
      title: "Category B",
      rates: [
        { location: "Barrie", sedan: 170, suv: 180 },
        { location: "Belleville", sedan: 360, suv: 400 },
        { location: "Beaches Area", sedan: 80, suv: 90 },
        { location: "Beamsville", sedan: 160, suv: 180 },
        { location: "Blue Mountain", sedan: 280, suv: 300 },
        { location: "Bolton", sedan: 70, suv: 80 },
        { location: "Bowmanville", sedan: 155, suv: 170 },
        { location: "Bracebridge", sedan: 330, suv: 370 },
        { location: "Bradford", sedan: 120, suv: 140 },
        { location: "Brampton", sedan: 80, suv: 100 },
        { location: "Brantford", sedan: 180, suv: 190 },
        { location: "Brighton", sedan: 330, suv: 350 },
        { location: "Brockville", sedan: 650, suv: 710 },
        { location: "Brooklin", sedan: 130, suv: 140 },
        { location: "Buffalo Airport", sedan: 310, suv: 335 },
        { location: "Burlington", sedan: 90, suv: 110 },
        { location: "Buttonville", sedan: 80, suv: 100 },
      ],
    },

    {
      title: "Category C",
      rates: [
        { location: "Caledon", sedan: 90, suv: 110 },
        { location: "Cambridge", sedan: 150, suv: 170 },
        { location: "Campbellville", sedan: 100, suv: 120 },
        { location: "Campbellford", sedan: 310, suv: 350 },
        { location: "Chatham-Kent", sedan: 535, suv: 575 },
        { location: "Claremont", sedan: 110, suv: 130 },
        { location: "Clarington", sedan: 180, suv: 190 },
        { location: "Cobourg", sedan: 220, suv: 230 },
        { location: "Collingwood", sedan: 250, suv: 275 },
        { location: "Concord", sedan: 60, suv: 80 },
        { location: "Courtice", sedan: 150, suv: 170 },
      ],
    },

    {
      title: "Category D",
      rates: [
        { location: "Davisville", sedan: 60, suv: 80 },
        { location: "Detroit", sedan: 700, suv: 750 },
        { location: "Downtown Toronto", sedan: 70, suv: 90 },
        { location: "Dundas", sedan: 130, suv: 150 },
      ],
    },

    {
      title: "Category E",
      rates: [
        { location: "East York", sedan: 80, suv: 100 },
        { location: "Etobicoke", sedan: 50, suv: 70 },
        { location: "Fort Erie", sedan: 290, suv: 310 },
        { location: "Ennismore", sedan: 295, suv: 320 },
        { location: "Elmira", sedan: 200, suv: 220 },
      ],
    },

    {
      title: "Category G",
      rates: [
        { location: "Georgetown", sedan: 80, suv: 90 },
        { location: "Georgina", sedan: 200, suv: 220 },
        { location: "Goodwood", sedan: 140, suv: 160 },
        { location: "Gravenhurst", sedan: 300, suv: 330 },
        { location: "Grimsby", sedan: 140, suv: 160 },
        { location: "Guelph", sedan: 135, suv: 150 },
      ],
    },

    {
      title: "Category H",
      rates: [
        { location: "Hamilton", sedan: 130, suv: 140},
        { location: "Hamilton MTN", sedan: 145, suv: 160},
        { location: "Hayden", sedan: 200, suv: 220 },
        { location: "Huntsville", sedan: 410, suv: 440 },
      ],
    },

    {
      title: "Category I",
      rates: [
        { location: "Ingersoll", sedan: 259, suv: 280},
        { location: "Innisfil", sedan: 155, suv: 175 },
      ],
    },

    {
      title: "Category K",
      
        rates: [
        { location: "Keswick", sedan: 160, suv: 170 },
        { location: "Kilbride", sedan: 105, suv: 115 },
        { location: "King City", sedan: 80, suv: 90 },
        { location: "Kingston", sedan: 450, suv: 475 },
        { location: "Kitchener", sedan: 170, suv: 180 },
      { location: "Kawartha lakes", sedan: 270, suv: 290 },
      ],
    },

    {
      title: "Category L",
      rates: [
        { location: "Leaside Area", sedan: 81, suv: 100 },
        { location: "London", sedan: 330, suv: 350 },
        { location: "Loyalist", sedan: 450, suv: 470 },
        { location: "Linsday", sedan: 265, suv: 290 },
        { location: "Lincoln", sedan: 160, suv: 180 },
      ],
    },

    {
      title: "Category M",
      rates: [
        { location: "Maple", sedan: 70, suv: 90 },
        { location: "Markham", sedan: 90, suv: 110 },
        { location: "Milton", sedan: 80, suv: 90 },
        { location: "Mississauga", sedan: 60, suv: 80 },
        { location: "Moore Park", sedan: 70, suv: 80 },
        { location: "Midtown", sedan: 60, suv: 80 },
        { location: "Midland", sedan: 260, suv: 300 },
        { location: "Montreal", sedan: 1000, suv: 1100 },
        { location: "Muskoka Lakes", sedan: 380, suv: 420 },
      ],
    },

    {
      title: "Category N",
      rates: [
        { location: "Napanee", sedan: 450, suv: 500 },
        { location: "Newmarket", sedan: 100, suv: 120 },
        { location: "Newcastle", sedan: 175, suv: 190 },
        { location: "Niagara Falls ON", sedan: 230, suv: 250 },
        { location: "North York", sedan: 60, suv: 80 },
      ],
    },

    {
      title: "Category O",
      rates: [
        { location: "Oakville", sedan: 70, suv: 90 },
        { location: "Orangeville", sedan: 110, suv: 130 },
        { location: "Orillia", sedan: 230, suv: 260 },
        { location: "Orono", sedan: 180, suv: 200 },
        { location: "Oshawa", sedan: 120, suv: 140 },
        { location: "North Oshawa", sedan: 130, suv: 150},
        { location: "Ottawa", sedan: 850, suv: 900 },
        { location: "Owen Sound", sedan: 340, suv: 380 },
      ],
    },

    {
      title: "Category P",
      rates: [
        { location: "Parry Sound", sedan: 399, suv: 440 },
        { location: "Peterborough", sedan: 260, suv: 280 },
        { location: "Pickering", sedan: 95, suv: 100 },
        { location: "Pickering North", sedan: 115, suv: 130},
        { location: "Picton", sedan: 430, suv: 470 },
        { location: "Port Colborne", sedan: 260, suv: 280 },
        { location: "Port Dover", sedan: 255, suv: 280 },
        { location: "Port Hope", sedan: 215, suv: 235 },
      { location: "Port Perry", sedan: 170, suv: 190 },
      { location: "Prince Edward County", sedan: 440, suv: 485 },

      ],
    },

    {
      title: "Category Q",
      rates: [
        { location: "Quinte West", sedan: 340, suv: 370 },
      ],
    },

    {
      title: "Category R",
      rates: [
        { location: "Richmond Hill", sedan: 80, suv: 100 },
        { location: "Rockport", sedan: 545, suv: 585 },
        { location: "Rosedale", sedan: 70, suv: 90 },
      ],
    },

    {
      title: "Category S",
      rates: [
        { location: "Schomberg", sedan: 90, suv: 100 },
        { location: "St Catharines", sedan: 205, suv: 220 },
        { location: "Stoney Creek", sedan: 130, suv: 145 },
        { location: "Stouffville", sedan: 110, suv: 120 },
        { location: "Stratford", sedan: 245, suv: 265 },
        { location: "Scarborough", sedan: 80, suv: 90 },
        { location: "Simcoe", sedan: 275, suv: 300 },
        { location: "Sarnia", sedan: 510, suv: 530 },
      ]   
    },

    {
      title: "Category T",
      rates: [
        { location: "Thornhill", sedan: 70, suv: 80 },
        { location: "The Danforth Area", sedan: 80, suv: 90 },
        { location: "Tillsonburg", sedan: 280, suv: 300 },
        { location: "Trenton", sedan: 340, suv: 370 },
      ],
    },

    {
      title: "Category U",
      rates: [
        { location: "Unionville", sedan: 80, suv: 90 },
        { location: "Uxbridge", sedan: 140, suv: 160 },
      ],
    },

    {
      title: "Category V",
      rates: [
        { location: "Vaughan", sedan: 60, suv: 70 },
        { location: "Victoria", sedan: 80, suv: 90 },
      ],
    },

    {
      title: "Category W",
      rates: [
        { location: "Wasaga Beach", sedan: 230, suv: 250 },
        { location: "Wainfleet", sedan: 220, suv: 240},
        { location: "Waterdown", sedan: 110, suv: 125 },
        { location: "Waterloo", sedan: 180, suv: 200 },
        { location: "Waterford", sedan: 210, suv: 230 },
        { location: "West Lincoln", sedan: 180, suv: 190 },
        { location: "Whitby", sedan: 110, suv: 120 },
        { location: "Whitby North", sedan: 115, suv: 125},
        { location: "Windsor", sedan: 670, suv: 720 },
        { location: "Woodbridge", sedan: 50, suv: 60 },
        { location: "Woodstock", sedan: 230, suv: 250 },
        { location: "Woodbine Garden", sedan: 82, suv: 99 },
        { location: "Woodbine Heights", sedan: 82, suv: 99 },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      <section
        className="h-[50vh] flex items-center justify-center text-center bg-cover bg-center"
        style={{ backgroundImage: "url('/toronto-airport-limo-rates.jpg')" }}
      >
        <div className="bg-black/60 p-10 rounded-lg">
          <h1 className="text-5xl font-bold mb-4">Airport Ride Rates</h1>
          <p className="text-gray-300">
            Premium airport transportation with flat rates across Ontario. Reliable service with professional drivers.
            A $17 Pearson Airport pre-arranged pickup fee applies to all arrivals
          </p>

          <Link href="/booking?custom=true">
            <button className="mt-8 bg-lime-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-lime-300 transition shadow-lg">
              Request Custom Quote
            </button>
          </Link>
        </div>
      </section>

      <section className="py-20 px-4 md:px-6 max-w-7xl mx-auto">
        {rateCategories.map((cat, i) => (
          <div key={i} className="mb-16">
            <motion.h2
              className="text-3xl font-bold mb-6 text-lime-400 border-b border-gray-800 pb-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
            >
              {cat.title}
            </motion.h2>

            <div className="w-full overflow-x-auto">
              <table className="w-full table-fixed border border-gray-800 text-sm md:text-base">
                <thead className="bg-gray-900 text-lime-400 sticky top-0 z-10">
                  <tr>
                    <th className="w-[40%] text-left p-3 border-r border-gray-800">
                      Location
                    </th>
                    <th className="w-[20%] text-center p-3 border-r border-gray-800">
                      Sedan
                    </th>
                    <th className="w-[20%] text-center p-3 border-r border-gray-800">
                      SUV
                    </th>
                    <th className="w-[20%] text-center p-3">
                      Book
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {cat.rates.map((r, index) => (
                    <tr
                      key={index}
                      className="border-t border-gray-800 hover:bg-gray-900 transition"
                    >
                      <td className="p-3 border-r border-gray-800">
                        {r.location}
                      </td>

                      <td className="text-center p-3 text-lime-400 font-semibold border-r border-gray-800">
                        ${r.sedan}
                      </td>

                      <td className="text-center p-3 text-lime-400 font-semibold border-r border-gray-800">
                        ${r.suv}
                      </td>

                      <td className="text-center p-3">
                        <Link
                          href={`/booking?pickup=${encodeURIComponent(
                            r.location
                          )}&drop=Pearson Airport`}
                        >
                          <button className="bg-lime-400 text-black px-3 py-1.5 text-sm rounded hover:bg-lime-300 transition">
                            Book
                          </button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </section>
      {/* AIRPORT LIMO SERVICE AREAS */}
      <section className="border-t border-gray-800 bg-[#090909] px-4 py-20 md:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-lime-400">
              Explore Our Routes
            </p>

            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Airport Limo Service Areas
            </h2>

            <p className="mx-auto mt-4 max-w-3xl leading-relaxed text-gray-400">
              Need airport transportation from another Ontario city? Select a
              service area below to view flat-rate sedan and SUV pricing,
              estimated travel time, and booking information.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {locations.map((location) => (
              <Link
                key={location.slug}
                href={`/${location.slug}`}
                className="group rounded-xl border border-gray-800 bg-black p-5 transition-all duration-300 hover:-translate-y-1 hover:border-lime-400 hover:bg-gray-950"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-white transition group-hover:text-lime-400">
                      {location.name}
                    </h3>

                    <p className="mt-2 text-sm text-gray-400">
                      Pearson Airport Limo
                    </p>
                  </div>

                  <span
                    className="text-lime-400"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-gray-800 pt-4">
                  <span className="font-semibold text-lime-400">
                    From ${location.sedan}
                  </span>

                  <span className="text-sm text-gray-500 transition group-hover:text-white">
                    View route →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
