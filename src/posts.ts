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
    slug: 'my-first-blog',
    title: 'My First Blog',
    date: 'Dec 2, 2026',
    summary: 'I’m Jimmy, a 16-year-old developer and entrepreneur. I spend a lot of my time learning, building things, and figuring out how to turn ideas into something real.',
    tags: ['PERSONAL', 'FIRST POST'],
    content: [
      'I’m Jimmy, a 16-year-old developer and entrepreneur. I spend a lot of my time learning, building things, and figuring out how to turn ideas into something real.',
      'I’ve wanted a place to share more than just finished projects. So this is where I’ll write about what I’m working on, what I’m learning, and the things that don’t always go to plan. Some posts might be about coding or building a product. Others might just be an idea I can’t stop thinking about.',
      'This is my first post. It’s a small start, but I’m excited to see where this goes. I hope you’ll follow along.',
      'More soon.',
    ],
  },
]
