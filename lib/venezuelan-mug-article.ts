export const MUG_ARTICLE_SLUG = "building-a-venezuelan-mug-shop-with-ai";
export const MUG_ARTICLE_SUMMARY = {
  slug: MUG_ARTICLE_SLUG,
  title: "From Paper Sketches to 25 Venezuelan Mug Designs",
  type: "Article",
  time: "2 min",
  date: "December 7, 2026",
  publishedAt: "2026-12-07",
  published: true,
  description: "From paper sketches to 25 mug designs: how I used AI to launch a Venezuelan mug shop in eight hours, and what I’m testing without paid ads.",
  cover: { src: "/blog/venezuelan-mugs/christmas-back-home.jpg", alt: "Two white Venezuelan Christmas mugs, with a red backdrop, soft lights, and a ribbon." },
};
export const MUG_ARTICLE = {
  ...MUG_ARTICLE_SUMMARY,
  hideCover: true,
  visuallyHideTitle: true,
  seoTitle: "How I Built a Venezuelan Mug Shop in 8 Hours with AI",
  intro: "I’d wanted to make something about Venezuela for a long time. I just didn’t know what it would be until I sat down with a piece of paper and started drawing the things I missed.",
  keywords: ["Venezuela", "AI and creativity", "Venezuelan mugs", "print-on-demand shop", "Fourthwall", "organic marketing"],
  sections: [
    ["", [
      "The bridge in Maracaibo. The string tied around a hallaca. The little figures in a Christmas pesebre. I loved that I could draw just one detail and recognize the whole thing. And I thought, what if I could put that feeling on the mug someone reaches for every morning?",
    ]],
    ["From paper to a mug", [
      "I took photos of my first sketches and sent them to Tom, my Dot from ChatGPT. Yes, I named him after Tom Holland. He helped me turn those sketches into a first version. Seeing it made me want to draw again. I went back to paper, tried a few more ideas, and got more specific with every round: which mug sizes I wanted, how small the illustrations needed to be, and what you should still be able to see when you turn the mug by its handle.",
      "Some things I knew as soon as I saw them. A hallaca that looks like a tamal? Back to the sketch. That was part of the fun. I wasn’t trying to draw a generic Christmas dinner. I wanted someone who grew up with it to recognize theirs.",
    ]],
    ["I’d sold mugs before. That’s why I made a plan.", [
      "Back in Venezuela, I sold mugs and T-shirts. I remembered how much work happened after the drawing: creating the concept and logo, finding someone to print it, and figuring out how to get it to people. This time, once I knew what I wanted to sell, I wanted to see how much of that work Tom and I could do in a day.",
      "We looked at what similar mugs cost, what I’d keep after printing, how online orders would be fulfilled, and which countries I could ship to. We compared storefronts I could start without a subscription.",
    ]],
    ["Then I built the store", [
      "I chose Fourthwall, picked a template, and sketched how I wanted people to browse the collections. I adjusted the layout and checked how the designs looked in the product previews. I already had my domain through GoDaddy, so I connected the store at shop.greddys.com without buying another domain or moving my portfolio.",
      "Eight hours later, I had [a live shop](https://shop.greddys.com/) and 25 mug designs. For me, that was about two weeks of work compressed into a day. The part that made me happiest, though, was seeing those little drawings from my desk together in a shop someone else could visit.",
    ]],
    ["Now comes the part I can’t predict", [
      "I brought in Grok at the end. I’m using its bots to research what to try on Instagram and TikTok and help make short videos I can post without paying for ads. I want to see what gets shared, what brings people to the shop, and whether any of those visits turn into orders. I know what I could build in eight hours. Now I want to see how far I can take it without an ad budget.",
    ]],
  ] as Array<[string, string[]]>,
};
