export type BlogPost = {
  slug: string
  title: string
  date: string
  summary: string
  tags: string[]
  content: string[]
}

export const posts: BlogPost[] = [
  {
    slug: 'building-a-game-about-being-a-computer',
    title: 'Building a game about being a computer',
    date: 'December 1, 2026',
    summary: 'What if the player was not a hero holding a sword, but the operating system of a computer pushed to its limits?',
    tags: ['OVERCLOCK', 'GAME DESIGN', 'BUILDING IN PUBLIC'],
    content: [
      'I want to make a game about being a computer.',
      'Not a game where you control someone sitting at a computer. You are the computer: its core operating system, trying to keep everything running while more and more work gets pushed through it. That idea became OVERCLOCK.',
      'The main decision is simple to understand and hard to balance. Turn up the clock speed and the system responds faster. You can reach more data packets and score more points, but the extra performance creates heat. Meanwhile, memory leaks keep accumulating in the background. Ignore them for too long and the whole system slows down.',
      'I like this setup because the controls are part of the story. At a low overclock, the cursor should feel heavy and delayed. At a high overclock, it should feel fast and precise—but the temperature should climb quickly enough to make that speed feel risky. The player should feel the trade-off, not just read it in a number on a meter.',
      'The packets give that trade-off something immediate to act on. Clean packets are opportunities. Errors are problems that can cost you heat and memory if you take them on—or score and control if you leave them alone. There is no perfect setting that solves every situation. You have to decide what the system can afford right now.',
      'The part I am most interested in is making the computer feel like it is actually under pressure. The cursor, screen, sound, and interface should all react as the machine approaches its limits. A warning should feel different from a normal status update; a crash should feel like the consequence of a decision you made a few seconds earlier.',
      'This is still a design in progress, not a finished game. I am starting with the core loop—move, process, manage heat, clear memory—and will keep refining it until the mechanics feel as tense as the idea. I will share what works, what does not, and what I learn while building it.',
      'The goal is not to keep the machine safe forever. It is to find out how much performance you can get before the system gives out.',
    ],
  },
]
