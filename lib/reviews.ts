export type Review = {
  name: string;
  location: string;
  service: string;
  rating: number;
  quote: string;
};

export const reviews: Review[] = [
  {
    name: "Maria L.",
    location: "Beaverton",
    service: "Emergency plumbing",
    rating: 5,
    quote:
      "Our water heater burst at 11pm and Northwind had someone here within the hour. Calm, clean, and the price was exactly what they quoted. Lifesavers.",
  },
  {
    name: "David & Priya R.",
    location: "Tigard",
    service: "Furnace replacement",
    rating: 5,
    quote:
      "They walked us through every option without the upsell pressure. New furnace installed the next morning and the house has never been cozier.",
  },
  {
    name: "James K.",
    location: "Lake Oswego",
    service: "Panel upgrade + EV charger",
    rating: 5,
    quote:
      "Upgraded our panel and installed an EV charger in a single visit. Permits handled, spotless work, and they actually explained what they did.",
  },
  {
    name: "Sandra M.",
    location: "Portland",
    service: "Care Club member",
    rating: 5,
    quote:
      "The Care Club pays for itself. Two tune-ups a year, no diagnostic fees, and I always get bumped to the front of the line. Worth every penny.",
  },
  {
    name: "Tom B.",
    location: "Gresham",
    service: "AC repair",
    rating: 5,
    quote:
      "During the heat wave they were slammed, but still got our AC running same-day. Honest tech who fixed the real problem instead of selling me a new unit.",
  },
  {
    name: "Aisha N.",
    location: "Hillsboro",
    service: "Drain cleaning",
    rating: 5,
    quote:
      "Booked online at night, got a text when the tech was on the way, and the drain's been perfect since. This is how every service company should run.",
  },
];
