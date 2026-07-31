export type Testimonial = {
  id: string;
  quote: string;
  role: string;
  company: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote:
      "Seagulls transformed our acquisition economics. We went from scattered channel buys to a unified, measurable pipeline — and scaled spend 3× without sacrificing lead quality.",
    role: "VP of Growth",
    company: "Meridian Insurance Group",
  },
  {
    id: "2",
    quote:
      "The data layer is what sets Seagulls apart. Real-time decisioning means we're not paying for traffic that will never convert. Our CPA dropped 28% in the first quarter.",
    role: "Director of Performance Marketing",
    company: "Atlas Financial Services",
  },
  {
    id: "3",
    quote:
      "As a publisher, the reporting transparency and payout reliability are unmatched. SubID tracking, dynamic pixels, and a dedicated partner team — this is how affiliate programs should work.",
    role: "Head of Monetization",
    company: "Northgate Digital Media",
  },
  {
    id: "4",
    quote:
      "Compliance isn't an afterthought here. Seagulls built monitoring into every layer of the funnel, which gave our legal team the confidence to scale into new verticals.",
    role: "Chief Marketing Officer",
    company: "Summit Home Services",
  },
];
