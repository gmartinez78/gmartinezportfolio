export const DREAM_ARTICLE_SLUG = "bringing-dreams-to-life-with-ai";
export const DREAM_TITLE = "What if you could bring your dreams to life?";
export const DREAM_DESCRIPTION = "Greddys Martinez reflects on turning a dream into an AI-generated video, and how creativity, human-centered design and vision can help brands and product teams imagine new possibilities.";
export const DREAM_STILL = "/blog/bringing-dreams-to-life-with-ai.jpg";
export const DREAM_GIF = "/blog/bringing-dreams-to-life-with-ai.gif";
export const DREAM_VIDEO = "/blog/bringing-dreams-to-life-with-ai.mp4";
export const DREAM_STILL_ALT = "A green dragon flies over a fantasy city in an AI-generated animation inspired by Greddys Martinez’s dream.";
export const DREAM_GIF_ALT = "An animated fantasy illustration pans from a woman at an arched castle window to a green dragon flying over a city.";
export const DREAM_ARTICLE_SUMMARY = {
  slug: DREAM_ARTICLE_SLUG,
  title: DREAM_TITLE,
  description: DREAM_DESCRIPTION,
  type: "Article",
  time: "2 min",
  publishedAt: "2026-12-23",
  date: "December 23, 2026",
  published: true,
  cover: { src: DREAM_STILL, alt: DREAM_STILL_ALT },
};
export const DREAM_ARTICLE = {
  ...DREAM_ARTICLE_SUMMARY,
  intro: "Have you ever imagined being able to see one of your dreams again, and actually share it with someone?",
  keywords: ["generative AI", "AI-generated video", "creative thinking", "human-centered design", "AI product design", "brand innovation", "product strategy"],
  sections: [["", [
  "A few days ago, I dreamed I was in a castle and had magical powers. It felt like something out of a Studio Ghibli film.",
  "My friends and I usually share these stories through voice notes. But this time, I thought: what if I could show them instead of just describing it?",
  "So I used AI to bring that dream to life in a video.",
  {
    "video": {
      "src": "/blog/bringing-dreams-to-life-with-ai.mp4",
      "label": "Original AI-generated dream animation",
      "caption": "AI-generated animation: a cloaked woman climbs a castle staircase, looks through an arched window, and sees a green dragon flying over a fantasy city."
    }
  },
  "And it made me think about the possibilities this opens up beyond storytelling.",
  "Imagine being able to visualize an idea for your business before it even exists. To show how a product could work, how somebody might experience it, or how an entire process could be redesigned. To take an idea from something abstract in your mind to something your team can see, discuss and build upon.",
  "We can now explore possibilities that previously required significant time, resources and investment just to visualize.",
  "This is why I believe design is becoming even more important. Having the tools to create something doesn't necessarily mean knowing what to create. We still need to understand the problem, question how things work today and imagine alternatives that nobody has considered yet.",
  "For brands and product teams, the real opportunity is to use AI to make those ideas tangible, challenge them and turn the strongest ones into something meaningful.",
  "I believe creativity, deep thinking and the ability to see possibilities where others see limitations will become some of our most valuable skills.",
  "And this is the value I bring to the companies I work with. Over the years, design has trained me to observe, research, challenge assumptions and imagine how things could work differently. AI now allows me to take that thinking further: to visualize an idea, build it, test it and iterate on it, connecting the initial vision with its execution.",
  "Every business has opportunities that are difficult to see when you're immersed in the day-to-day. Sometimes, all it takes is a different perspective, the right questions and someone who can make those possibilities tangible.",
  "If I can bring something I dreamed about to life, imagine what we could create together for your brand, your product or your business. What ideas haven't you explored yet? What experiences could exist that you haven't imagined?",
  "**Think in possibilities. Build with AI. Trust the human behind the vision.**"
]]] as Array<[string, Array<string | { video: { src: string; label: string; caption: string } }>]>,
};
