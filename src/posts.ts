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
    slug: 'building-nucleus',
    title: 'Building Nucleus: a private AI notebook for Mac',
    date: 'Dec 8, 2026',
    summary: 'I’m building Nucleus, a native macOS alternative to NotebookLM that keeps your AI notebook on your own Mac.',
    tags: ['BUILDING IN PUBLIC', 'MACOS', 'AI'],
    content: [
      'I’ve started building Nucleus: a local-first notebook for Mac. The idea is simple: make something in the spirit of Google’s NotebookLM, but native to macOS and designed to keep your work on your own machine.',
      'Nucleus is being built with SwiftUI and local Ollama models. My goal is to make it useful for collecting notes and working with your own material without sending it to a cloud service. No cloud, no Docker, and no complicated setup should be part of the experience.',
      'Privacy is the reason I’m exploring this. Notes can hold personal thoughts, rough ideas, and information you would rather not hand over to another service. I want Nucleus to feel like a capable AI notebook while keeping that data local.',
      'It’s still early, and there’s plenty to figure out. I’m building Nucleus in public and will share what works, what doesn’t, and what I learn along the way. This is the beginning, not a launch announcement.',
      'More soon.',
    ],
  },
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
  {
    slug: 'zarathustras-last-summer',
    title: "Zarathustra's Last Summer",
    date: 'Dec 6, 2026',
    summary: 'An old philosopher spends his last summer confronting death, freedom, loneliness, and the fierce vitality of being alive.',
    tags: ['FICTION', 'PHILOSOPHY'],
    content: [
      'He stood there. Summer was coming to an end, and the grass was becoming sparse and scorched. Zarathustra bent down, controlling his slightly trembling knees, and pressed his cheek close to the ground. A gentle breeze from the banks of the Rhine, from Siberia, passing through Westminster Abbey, and sweeping across Klingsor\'s garden blew softly against his numb, withered cheeks. He sat down, facing a lake that resembled a black mirror.',
      'He knew that everyone must eventually die. Yet in his consciousness, the concept of "eternity" also existed. This gave him a profound sense of sorrow regarding death, a sense of irreparable flaw.',
      'However, he also recalled the saying of the ancient Greek philosopher Epicurus: as long as you are still capable of pondering the question of death, it means you are still alive, and thus you do not need to worry about death.',
      'Scientists and doctors representing rationality told Zarathustra that this would be his last summer. He touched the tip of a fragrant blade of grass with the tip of his tongue, letting the dew condensed by the nature of life flow to the tip of his heart. He decided to go out for a walk.',
      'Carried by thick smoke and clanging sounds, like a puff of gas composed of nothingness, he gently descended upon the land of Paris. The path leading to freedom passed through Café de Flore. Listening, Zarathustra pushed open the door of Café de Flore. The crisp sound of the bell rang twice, and a man who had been sitting there for a long time raised his head, gesturing for Zarathustra to sit opposite him. Accustomed to surviving in the rationality and calculations of the modern world, he felt confused, but when he looked into the man\'s eyes, he experienced a long-lost feeling of being perceived as a human being—and a soul—rather than an object, a feeling that had rarely appeared since he stepped into society. In the past, like those around him, he was merely a tiny cog in a massive society.',
      'Zarathustra sat down, formally pushing aside the vase blocking his view, and then looked at the man. Yet the man\'s gaze remained focused on the vase; watching him fall into deep thought, Zarathustra muttered to himself:',
      '"What on earth is the difference between human existence and the existence of things?" As his words trailed off, the man suddenly smiled, turned toward Zarathustra, and said, "I am Jean-Paul Sartre; I see your existence."',
      'Zarathustra stared at Sartre in puzzlement, but the latter immediately followed up with a question. His voice seemed to exist, yet felt like nothingness—full of breath yet drifting, as if the existence of the voice itself were nothingness, coming from the depths of the soul and striking straight at Zarathustra\'s heart. A wave of dizziness washed over him, but he felt an inexplicable peace, able only to watch as Sartre picked up the wine glass on the table, spun it, and then filled it with wine. Darkness descended abruptly from the sky like an endless curtain; the bustling traffic outside the window, the waiters, the guests, the laughter, the loneliness, the frustration, and the hatred inside the shop all vanished, leaving only himself, Sartre, and a single table and chairs, while a mysterious sound echoed throughout the space.',
      '"It\'s a bit like an empty container that needs to be filled before it can become something." Amidst all the nothingness, Sartre said, "Therefore, human beings do not possess any predetermined essence; human existence is originally nothingness, and its essence remains to be formed."',
      'Suddenly, within the endless nothingness, Zarathustra saw an actor. He saw the actor\'s urgent inner desire to find his role. Countless roles shifted rapidly across the actor, yet none could ever become the actor\'s entirety. He saw the actor trying his best to fill his own nothingness, yet forever unable to achieve it.',
      '"Does this mean that human beings are doomed to submit to emptiness and futility?" Zarathustra asked.',
      '"It is precisely in this state that the unique dignity of humanity is born. Exactly for this reason, actors can play roles as they please, and we can act freely," the philosopher said, his eyes full of vitality at that moment, as clear as a newborn\'s. "In other words, a human is never anything, but is always becoming something. In this sense, man is free, or rather, man is freedom itself. Man\'s only lack of freedom is his inability to escape freedom."',
      'Amidst the darkness, a group of students appeared again. Some of them chose to pursue further studies, while others went straight to work, flashing by like a fleeting vision, while a group of bandits abetted a young adult to go astray. Watching this, Zarathustra could not help feeling heartbroken. The philosopher said:',
      '"Man is the creator of his own values. You must not only make choices, but you must also establish the criteria for your choices for yourself. You yourself are the legislator, bearing absolute responsibility for every choice you make."',
      'With that, Sartre suddenly gave Zarathustra a push, causing him to lean backward sharply. But wondrously, he did not fall; he felt himself become a feather, free and light. He opened his arms, letting the darkness envelop his torso, facial features, and brain.',
      'He tumbled, leaped, and ran through space, with the endless nothingness retreating rapidly beside him. Within rational science, his physical body had not felt such lightness for a long time. It was as if he had returned to childhood, kicking up bursts of black sand with his feet; then he grew into an adult, constructing houses and cars in the emptiness; then he grew old and aged, lying peacefully on a flat surface.',
      'In a flash, he felt suffocated. His chest felt as though it were being pressed by a heavy stone. He struggled and gasped for breath; before his eyes, his experiences of childhood, youth, adulthood, and middle age played out one by one. At that moment, he became the past, the present, and the future. He saw every choice he had made, saw how his value system made judgments of right and wrong over and over again, and saw those moments of choice when arguing with parents or parting with partners. After endless freedom and the re-experience of life, he felt with astonishment the heaviness of his heart. The feeling of pressure on his chest continued to intensify, and he felt that his heart had touched the chill of death. For the first time, he discovered that freedom and death are so closely intertwined.',
      'The philosopher gently tapped the café table, and Zarathustra abruptly opened his eyes. The philosopher did not speak, but simply handed over a book by a Czech writer, The Unbearable Lightness of Being. At that moment, Zarathustra deeply perceived that human existence has infinitely unfolding possibilities, unrestricted by any essence. This was a free and light experience. Yet this light freedom was also lonely and heavy, because man must bear all choices alone and shoulder his own life alone.',
      'A breeze blew through the louvers of Café de Flore, sweeping away the dust on the table of the two thinkers, as well as Zarathustra\'s sense of loneliness, loss, and aging. A raindrop pierced the night sky of Paris, landing softly on the back of his aged, withered hand. At the moment the water droplet touched his skin, a cluster of flames—the fire Prometheus brought to the human world—seemed to ignite within his body. It was the fire of life, the fire of existence. The temperature of the flame was so high that it seemed to instantly turn the water droplet into steam. Burn that modern rationality and science all to ashes! Zarathustra heard a roar within his heart, and he eagerly rushed onto the street. When he steadied himself and opened his eyes to look around, he was astonished to find that the passing pedestrians had lost their faces, wandering aimlessly and directionless like souls, with a line of text written where their "faces" should have been: "God is dead."',
      'The earth seemed to be plummeting downward. An endless night was approaching. It was getting colder and colder. That so-called truer, purposeful, and unified world of essence simply did not exist. Zarathustra walked and reflected. People\'s belief in God was not real, but based on a pious conviction. A short German man appeared before Zarathustra, looking like a madman amidst the crowd of ghosts, out of place, roaring wildly.',
      '"In this chaotic and disordered world, we need comfort," Nietzsche said, grabbing Zarathustra\'s arms. "Striving for life is an instinct of life for human beings, but look at these people around us!" Zarathustra looked around. "In suffering, man always suffers setbacks and pain, feeling powerless and humble. To ease the pain and soothe self-deprecation, Christianity created asceticism, proclaiming that asceticism is noble."',
      '"But the desires of life are real and legitimate. All comforts and theories are illusions; man has nothing left." Nietzsche opened his arms, welcoming the raging wind. "There is still one thing left: human vitality." With that, Zarathustra saw this wonderful man dancing amidst the roaring waves. His dance steps were chaotic, random, and completely without method, yet like a pebble thrown onto the surface of a lake, they stirred up splashes of water called life! Spinning were his arms, beating were his limbs, and ringing in his ears were the music of Bach and the epics of Homer!',
      '"Ah! Facing a meaningless world and a meaningless life, run!" The boulder falls, and Sisyphus endlessly and meaninglessly pushes the boulder. But the struggle itself toward the heights is enough to fill a man\'s heart!',
    ],
  },
]
