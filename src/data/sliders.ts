// SLIDE TIMING
// How long each slide stays before the next one, in milliseconds.
// 5000 means five seconds. Every slider loops, and visitors can pause it.

export const sliderTiming = {
  applications: 5000, // "Where it applies" on the home page
  highlights: 7000, // open positions, SPARC project, 5G-AKA paper
  people: 5000, // the student row, when it is wider than the screen
  network: 6000, // "How the network works" on the 5G/6G theme page
} as const;

export type SliderName = keyof typeof sliderTiming;
