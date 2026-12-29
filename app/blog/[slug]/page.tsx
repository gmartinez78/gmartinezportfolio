import { Fragment } from "react";
import { HumanArticle, humanArticleMetadata } from "@/components/blog/human-article";
import { HUMAN_ARTICLE_SLUG } from "@/lib/human-article";
import { CustomSoftwareArticle, softwareArticleMetadata } from "@/components/blog/custom-software-article";
import { SOFTWARE_ARTICLE_SLUGS } from "@/lib/custom-software-article-route";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { withBasePath } from "@/lib/site";
import { SiteFooter } from "@/components/site-footer";
import { BLOG_POSTS } from "@/lib/blog-posts";
import { buildMetadata, getAbsoluteUrl, getArticleSchema, getBreadcrumbSchema } from "@/lib/seo";
import { DREAM_ARTICLE, DREAM_ARTICLE_SLUG, DREAM_STILL, DREAM_STILL_ALT, DREAM_VIDEO, DREAM_TITLE, DREAM_DESCRIPTION } from "@/lib/dream-article";
import { DreamCover } from "@/components/blog/dream-cover";
import { BOOK_PROMOS, contactHref, getPostPromo } from "@/lib/blog-promo";
import { RelatedArticleCards } from "@/components/blog/related-article-cards";
import { InlineContactLine, RelatedProjectCard, TalkAboutThisBox } from "@/components/blog/post-promo";
import { BookPromoCards } from "@/components/blog/book-promo-cards";

import { MUG_ARTICLE, MUG_ARTICLE_SLUG } from "@/lib/venezuelan-mug-article";
import { MugCollectionCards, MugCollectionHero } from "@/components/blog/mug-collection-cards";

type GalleryImage = { src: string; alt: string; caption: string };
type Block = { video: { src: string; label: string; caption: string } } | { gallery: GalleryImage[] } | string | { list: string[] } | { image: { src: string; alt: string; caption?: string; width?: number; height?: number; maxWidth?: number } };
type Post = { type: string; time: string; title: string; intro: string; sections: Array<[string, string | Block[]]>; cover?: { src: string; alt: string }; hideCover?: boolean; visuallyHideTitle?: boolean; date?: string; keywords?: string[]; seoTitle?: string };

function renderInline(text: string) {
  return text.split(/(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      const external = /^https?:\/\//.test(link[2]);
      return <a key={i} href={link[2]} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="underline decoration-[#1183D0]/40 underline-offset-4 transition-colors hover:text-[#0E6FB4]">{link[1]}</a>;
    }
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i} className="font-semibold text-[#141114]">{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}

function renderBody(body: string | Block[]) {
  const blocks = typeof body === "string" ? [body] : body;
  return blocks.map((block, i) => typeof block === "string"
    ? <p key={i} className="mt-4 text-lg leading-8 text-[var(--ui-color-text-body)]">{renderInline(block)}</p>
    : "gallery" in block
      ? <div key={i} className="my-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {block.gallery.map((image) => (
            <figure key={image.src}>
              <img src={withBasePath(image.src)} alt={image.alt} decoding="async" className="h-auto w-full rounded-[18px]" />
              <figcaption className="mt-2 text-sm leading-6 text-[#5c5960]">{image.caption}</figcaption>
            </figure>
          ))}
        </div>
    : "video" in block
      ? <figure key={i} className="my-8">
          <video className="mx-auto block h-auto w-full max-w-[390px] rounded-[18px] bg-black" width={704} height={1280} controls playsInline preload="metadata" aria-label={block.video.label}>
            <source src={withBasePath(block.video.src)} type="video/mp4" />
            <a href={withBasePath(block.video.src)}>Open the original video</a>
          </video>
          <figcaption className="mt-3 text-center text-sm leading-6 text-[#5c5960]">{block.video.caption}</figcaption>
        </figure>
    : "image" in block
      ? <figure key={i} className="mt-8">
          <img src={withBasePath(block.image.src)} alt={block.image.alt} width={block.image.width} height={block.image.height} loading="lazy" decoding="async" className="mx-auto h-auto w-full max-w-[480px] rounded-[18px]" style={block.image.maxWidth ? { maxWidth: block.image.maxWidth } : undefined} />
          {block.image.caption ? <figcaption className="mt-3 text-center text-sm leading-6 text-[#5c5960]">{block.image.caption}</figcaption> : null}
        </figure>
      : <ul key={i} className="mt-4 list-disc space-y-2 marker:text-[var(--ui-color-brand-primary)] pl-6 text-lg leading-8 text-[var(--ui-color-text-body)]">{block.list.map((item, j) => <li key={j}>{renderInline(item)}</li>)}</ul>);
}

const posts: Record<string, Post> = {
  [DREAM_ARTICLE_SLUG]: DREAM_ARTICLE,
  "grateful-to-spend-christmas-with-myself": {
    hideCover: true,
    date: "December 21, 2026",
    cover: { src: "/blog/grateful-to-spend-christmas-with-myself.gif", alt: "Flat illustrated Christmas card on a deep forest-green background with \"Merry Christmas\" lettering, a decorated tree with twinkling lights, wrapped gifts, a hallaca, a blue floral mug and a coloring book. On a cream postcard, a handwritten letter writes itself: \"Dear Santa, this year I want to spend Christmas by myself\" with a heart, and a stamp reads \"Con cariño, Greddys\" with a small Venezuelan flag. Snow falls gently." },
    type: "Article",
    time: "3 min",
    title: "This Year, I'm Grateful to Spend Christmas With Myself",
    seoTitle: "This Year, I'm Grateful to Spend Christmas With Myself",
    intro: "Dear Santa, this year I want to spend Christmas by myself. What I miss most about Christmas is my grandma. And making hallacas as a family, playing music together, and getting dressed up just to stay at home. Since I left home, I have celebrated Christmas in different ways, in different countries, with people I care about and with people I had just met. This year I'm choosing something different.",
    keywords: ["product design","design mindset","designing for people","intentional design","living abroad","design careers","personal reflection"],
    sections: [
          [
                "\"You shouldn't spend Christmas alone\"",
                [
                      "Every December I hear the same thing. People get together, even if it's just two or three of them, so they feel less alone, because they grew up with big family Christmases. I understand that. When you remember a full house, a loud kitchen and a long table, a smaller night can feel like something is missing.",
                      "But I think feeling small is mostly about how you look at it. It happens when you compare tonight with the past instead of being in the present.",
                      "I have already spent Christmas with people I barely knew, just because you shouldn't be alone on Christmas. It didn't make me miss home less. So this year I stopped listening to that rule. Why the hell not?",
        {"image": {"src": "/blog/grateful-to-spend-christmas-with-myself-home-alone-run.gif", "alt": "Kevin McCallister from Home Alone runs happily through the empty family house, arms in the air.", "caption": "Me, the first morning I chose Christmas on my own. Scene from Home Alone (1990), via GIPHY.", "width": 280, "height": 210, "maxWidth": 420}}
                ]
          ],
          [
                "Designing a Christmas for one",
                [
                      "I like knowing myself well enough to be comfortable on my own. I love spending time with myself, and I don't need a full room to make Christmas at home.",
                      "So this year I'm designing Christmas for me. I'm cooking my own Christmas dinner, calling my family on video, writing about the season, and staying close to home through the [Venezuelan coloring books](/libros/) and [mugs](https://shop.greddys.com/) I've been making. I'm not trying to copy a family night for twenty people. I chose each part: the food I want to cook, the people I want to call, the things I want to make.",
        {"image": {"src": "/blog/grateful-to-spend-christmas-with-myself-home-alone-sundae.gif", "alt": "Kevin McCallister from Home Alone sits in a big armchair eating a giant ice cream sundae on his own.", "caption": "Christmas dinner, my rules. Scene from Home Alone (1990), via GIPHY.", "width": 360, "height": 360, "maxWidth": 360}}
                ]
          ],
          [
                "Intention over default",
                [
                      "We often treat holidays the way teams treat products: we keep the template we inherited and never ask if it still fits. Some people say you have to keep the old shape, fill the room and follow the script, so the day doesn't feel empty. Others say that if you can't have the original version, the day doesn't count.",
                      "I think both miss the present. Design changed how I look at defaults. It's not only a job title or a Figma file. It's a way of paying attention. When I cook dinner for one, make books and mugs that carry a piece of home, or design products for people I may never meet, I start with what is true today. What does this person need now, not what an old habit says they should want?",
                      "Sometimes designing for people starts with knowing how to design for yourself."
                ]
          ]
    ],
  },
  "that-cheese-looks-wrong": {"type": "Article", "time": "2 min", "title": "My Most Useful AI Feedback This Year Was “That Cheese Looks Wrong.”", "date": "December 17, 2026", "cover": {"src": "/blog/cheese-after.jpg", "alt": "Illustrated Venezuelan arepa with two flat rounds of queso de mano"}, "intro": "I was working on an illustration of a Venezuelan arepa. The composition was right. The colors worked. The cheese looked believable.", "sections": [["", ["It was also the wrong cheese.", "If you’ve held a piece of queso de mano, you know what I mean. It has a particular shape and thickness. The illustration was close enough that someone unfamiliar with it could approve it immediately. I could see why it was wrong before I could explain why.", {"gallery": [{"src": "/blog/cheese-before.jpg", "alt": "Illustrated arepa with a folded slice of cheese", "caption": "First draft: the cheese folds over itself."}, {"src": "/blog/cheese-after.jpg", "alt": "Illustrated Venezuelan arepa with two flat rounds of queso de mano", "caption": "Revised: two larger, flatter rounds of queso de mano."}]}, "This is the part of working with AI that doesn’t make the demo reel. Nobody wants to watch me inspect cheese for twenty minutes. Fair. I didn’t particularly want to be there either.", "But that moment changed the feedback I gave. Instead of asking for a more realistic image, I could point to a reference and say: look at the thickness and how it sits inside the arepa. And please, for the love of lunch, don’t change the rest of the illustration.", "I’ve been thinking about how often that happens in product design, too. You see a polished screen and something feels off. The useful work is turning that feeling into something specific enough for another person to see, test, or disagree with.", "My favorite review question lately is: What would someone who knows this really well notice first?", "Sometimes it’s a confusing label. Sometimes it’s the cheese."]]], "hideCover": true, "keywords": ["product design", "AI illustration", "design feedback", "Venezuelan arepa"]},
  "by-9am-linkedin-has-already-lapped-me": {"type":"Article","time":"2 min","title":"By 9 a.m., LinkedIn Has Already Lapped Me","intro":"I opened LinkedIn while my coffee was brewing. One person had built an app over the weekend. Another had automated their entire workday. A third was explaining why the tool I learned last Tuesday was already obsolete.","date":"December 16, 2026","cover":{"src":"/blog/by-9am-linkedin-has-already-lapped-me.gif","alt":"Michael Scott from The Office bursts out of his office and says, “Oh my god! Okay, it’s happening!”"},"sections":[["",["My coffee machine was still preheating. Frankly, so was I.",{"image":{"src":"/blog/by-9am-linkedin-has-already-lapped-me.gif","alt":"Michael Scott from The Office bursts out of his office and says, “Oh my god! Okay, it’s happening!”","maxWidth":280}},"The funny part is that I know these are three different people. My brain puts them in a trench coat and calls them **“everyone.”** Then I compare my Tuesday morning to their combined output."]],["Apparently, everyone is using AI. Except most people aren’t using it daily.",["In [Gallup’s August 2026 survey](https://www.gallup.com/workplace/716585/ai-changing-employees-spend-time-work.aspx), **16% of U.S. employees said they used AI at work every day.** That’s real adoption. It’s also a long way from the version of LinkedIn where even the office printer has an agent.","And there’s a reason the scroll can leave you feeling a little worse about yourself. A [meta-analysis of social media experiments](https://doi.org/10.1080/15213269.2023.2180647) found that exposure to people who seemed better off tended to make viewers feel worse and judge themselves more harshly. The studies weren’t about AI on LinkedIn specifically, but they make that little post-scroll mood drop feel less mysterious."]],["I like AI. I just don’t want every shortcut to become a deadline.",["As a designer, I love that I can try five versions of an idea without losing an afternoon. I can also make five versions of the wrong idea before lunch. Very efficient. Terrible use of lunch.","The extra time is useful when I spend it on something that actually improves the work: watching someone try the flow, fixing the confusing bit, or closing my laptop before I invent a sixth version no one asked for.","So the next time I feel behind, I want to ask: **Was this something I wanted to do before I opened the app?**","And if the answer is no, I’m going to finish my coffee."]],["",["GIF: [The Office on GIPHY](https://giphy.com/gifs/theoffice-MZocLC5dJprPTcrm65)."]]],"keywords":["AI at work","social comparison","product design","LinkedIn"],"hideCover":true},
  [MUG_ARTICLE_SLUG]: MUG_ARTICLE,
  "for-anyone-who-lives-away": {
    hideCover: true,
    date: "December 3, 2026",
    cover: { src: "/blog/for-anyone-who-lives-away.gif", alt: "A flat lay on a light wood table: the closed Viaja a Caracas coloring book tilted behind an open book showing a black-line teleférico illustration, with colored pencils, a watercolor palette and small gold stars around it. In the animation the pages turn through more Caracas illustrations: a plaza, a church, a cathedral and a street." },
    type: "Article",
    time: "2 min",
    title: "For Anyone Who Lives Away: I Colored Memories Instead of Bunnies",
    seoTitle: "For Anyone Who Lives Away: I Colored Memories Instead of Bunnies",
    intro: "This is for anyone who lives away from Venezuela and wants to connect with their roots, or simply wants something relaxing. And if you love to color, it is for you too.",
    keywords: ["Venezuela", "Caracas", "coloring book", "Viaja a Caracas", "living abroad", "AI and creativity"],
    sections: [
      ["", [
        "Sometimes I need to make things that are just for me, and to remember where I come from. I started with ideas on paper. Then I used AI to speed everything up, and I managed to put together a complete book.",
        "What matters to me is not the speed. It is that AI lets me create things that also remind me I need breaks. Instead of coloring bunnies, I wanted to color memories of my favorite cities in Venezuela.",
      ]],
      ["Caracas first", [
        "The first one is Caracas. For me, Caracas means a process of growth. I always went to Caracas for weddings, paperwork, or changes, and it still marked me.",
        "That is the city in *Viaja a Caracas: Colorea sus lugares más icónicos*, a Spanish-language coloring book with 20 illustrations: the teleférico, the plazas, the churches, the monuments, the streets. It is the first book in the series *Viaja a Venezuela para colorear*. More will be added, one by one. *Viaja a Barquisimeto* is already out too, the second book in the series.",
        "If you're curious:",
        { list: ["*Viaja a Caracas*: [Amazon España/Europa](https://amzn.eu/d/09Q8odEq) · [Amazon US](https://a.co/d/0dcuOOBa)", "*Viaja a Barquisimeto*: [Amazon US](https://a.co/d/02O1WDfs)"] },
      ]],
      ["One last thing", [
        "Right now, AI is feeding a lot of anxiety about work. I understand it. But it also has very positive things for creativity. For me, it helped me make something I needed, and it reminded me to take a break.",
      ]],
    ],
  },
  "agent-in-production-needs-a-way-to-be-wrong": {
    hideCover: true,
    date: "December 4, 2026",
    cover: { src: "/blog/agent-in-production-needs-a-way-to-be-wrong.gif", alt: "A silver laptop on a dusty-teal desk, a hand on the trackpad beside a cream mug and notebook, showing an agent-run console. A shipping update fails, an Undo button and a Permission denied badge appear, and a Needs a person handoff card slides in with a Take over action." },
    type: "Article",
    time: "3 min",
    title: "An Agent in Production Still Needs a Way to Be Wrong.",
    seoTitle: "An Agent in Production Still Needs a Way to Be Wrong",
    intro: "It's the last day of AWS re:Invent, a week framed around putting AI agents into production. The design problem that does not get solved on a keynote stage is what happens when the agent is wrong.",
    keywords: ["AI agents", "AI product design", "enterprise UX", "human in the loop", "undo", "AWS re:Invent"],
    sections: [
      ["Production is not a demo that happens to be live", [
        "Amazon's own preview of the conference said the conversation has shifted. Where last year introduced the concept, this year is \"the year organizations put AI agents to work running real operations,\" including how to run them safely and securely ([aboutamazon.com](https://www.aboutamazon.com/news/aws/what-is-aws-reinvent)). The Data and AI keynote was billed around getting agents into production ([aws.amazon.com](https://aws.amazon.com/events/reinvent/sessions/keynotes/)).",
        "That is a different problem from a polished walkthrough. In a demo, the happy path is the point. In production, the agent already has permission to do something that affects a customer, a record, or a system of record. The design has to assume it will sometimes do the wrong thing.",
      ]],
      ["Two ways to treat a mistake", [
        "The infrastructure argument says production is a reliability problem. Better models, better evaluation, better security, and the error rate will fall. When something goes wrong, engineering will see it in the logs. The interface, in this view, is not the main risk.",
        "The operations argument says an agent in production still needs a way to fail in front of a person: an undo, clear permissions, an audit trail, and a clean handoff when it should stop. Logs help the team later. They do not help the person who has to reverse a change now.",
        "I'm with the second. Quality and security matter. They are not a substitute for a designed recovery.",
      ]],
      ["What \"wrong\" looks like when it is already live", [
        "An agent that books the wrong thing, changes an access right, or sends a message to a customer has already acted. If there is no undo, no record of what it did, and no way to pass the case to a person, it is not in production. It is a demo with real consequences.",
        "In the enterprise products I've worked on, the hard part of automation was never the successful run. It was the moment someone had to interrupt it, understand what already changed, and take the next step without making the damage worse.",
        "That is design work:",
        { list: ["undo, or a clear reversal, for actions that should not be permanent on the first try;", "permissions that are visible before the agent acts, and denied when it should not;", "an audit trail a person can actually read, not only a log a system can store;", "a handoff that moves the case to a human with the context of what was attempted and what failed."] },
      ]],
      ["Don't ship the demo as the operating model", [
        "If this week is really about agents in production, the question I would take back to a team is not how impressive the run looked. It is whether a person can stop it, reverse it, and take over when it is wrong.",
        "A production agent that cannot be undone is not finished. It is only unsupervised.",
      ]],
    ],
  },
  "a-site-cant-be-only-a-little-accessible": {
    hideCover: true,
    date: "December 3, 2026",
    cover: { src: "/blog/a-site-cant-be-only-a-little-accessible.gif", alt: "Two hands in sage knit sleeves hold a tablet on a warm sand table beside a grocery tote and a bowl of grapes, showing a Grove grocery app. A screen-reader focus ring moves from the search field onto a product, then stops on an unlabeled filter icon whose caption reads only Button." },
    type: "Article",
    time: "3 min",
    title: "Twenty Years On, a Site Can't Be Only a Little Accessible.",
    seoTitle: "Twenty Years On, a Site Can't Be Only a Little Accessible",
    intro: "Today is the International Day of Persons with Disabilities. The UN is not asking teams to post a kind message. It is marking twenty years of a rights convention by looking at a gap product work still treats as optional: whether information is actually reachable.",
    keywords: ["accessibility", "information accessibility", "CRPD", "European Accessibility Act", "inclusive design", "UX design"],
    sections: [
      ["The unfinished work is information, not a poster", [
        "The 2026 theme is \"The CRPD at 20: Building on Progress, Advancing the Future,\" twenty years after the Convention on the Rights of Persons with Disabilities was adopted. The official observance is meant to examine remaining gaps in information accessibility and inclusive communication, and how digital products affect participation and employment ([un.org](https://www.un.org/en/observances/day-of-persons-with-disabilities)). An estimated 1.3 billion people live with significant disability, about 16% of the world's population ([un.org](https://www.un.org/en/observances/day-of-persons-with-disabilities)).",
        "That is a product problem. If someone cannot find the price, complete a grocery order, or read the information a service is built around, they are not included in the product. A commemorative post does not fix that.",
      ]],
      ["Europe already made this an obligation", [
        "In the EU, accessibility requirements have applied since 28 June 2025 to covered products and services placed on the market after that date, including online shops ([europa.eu](https://europa.eu/youreurope/business/selling-in-eu/selling-goods-services/accessibility/index_en.htm)).",
        "A French court has already said what that means in practice. On 4 June 2026, the Tribunal judiciaire de Caen, in an emergency injunction, ordered Carrefour France to make its e-commerce services — carrefour.fr and the Carrefour mobile app — conform to the accessibility requirements of the French Consumer Code and the arrêté of 9 October 2023, under a penalty of €500 per day, six months after the order ([interetaagir.org](https://www.interetaagir.org/wp-content/uploads/2026/06/TJ-de-Caen-ord.-4-juin-2026_API-DV-et-DROIT-PLURIEL-c.-CARREFOUR.pdf)). Six months later is 4 December.",
        "The court recorded that Carrefour's own accessibility statement put conformity at 71.21% against the RGAA, and wrote that the e-commerce site \"cannot be only a little accessible; it must be wholly so\" (\"ne peut pas être seulement un peu accessible, il doit l'être totalement\") ([interetaagir.org](https://www.interetaagir.org/wp-content/uploads/2026/06/TJ-de-Caen-ord.-4-juin-2026_API-DV-et-DROIT-PLURIEL-c.-CARREFOUR.pdf)).",
        "This is a civil injunction with a daily penalty, not an administrative fine, and I am not claiming whether the order has been met. I am claiming that the court refused to treat a partial score as enough.",
      ]],
      ["Two ways to read a 71% score", [
        "The progress reading says 71% is evidence of work already done. Accessibility is hard, large sites improve in stages, and an awareness day is for celebrating that movement. A score that high, in this view, should not be treated as failure.",
        "The rights reading says a grocery service that is 71% accessible is still closed to the person who hits the unlabeled field, the image with no useful alternative, or the form they cannot complete. Partial progress is real. It is not the same as access.",
        "I'm with the second. A little accessible is not accessible. The court said that plainly, and it matches what information accessibility actually demands: the person has to be able to use the service, not merely encounter a better percentage than last year.",
      ]],
      ["The work is still in the product", [
        "If today is going to mean something in a product team, it is not a branded graphic. It is whether a person using a screen reader can get through the flow the business already offers everyone else.",
        { list: ["treat information accessibility as an obligation of result, not a backlog theme;", "do not mistake a mid-range audit score for a usable service;", "judge the work by whether someone can complete the task, not by whether the company posted about the day."] },
        "Twenty years after a treaty, the gap is still in the interface. That is the work.",
      ]],
    ],
  },
  "sale-didnt-end-when-the-timer-did": {
    hideCover: true,
    date: "December 11, 2026",
    cover: { src: "/blog/sale-didnt-end-when-the-timer-did.gif", alt: "A pair of hands holding a phone against a dusty-rose background, beside a cream cup and a linen napkin, showing an Alder checkout for a clay wool throw. A dark banner reads Sale ends in 00:12, with a $89 price and an Only 2 left label. In the animation the timer counts down to 00:00 and then resets to 10:00, while the price does not change." },
    type: "Article",
    time: "3 min",
    title: "The Sale Didn't End When the Timer Did. That Was the Design.",
    seoTitle: "The Sale Didn't End When the Timer Did. That Was the Design",
    intro: "Black Friday and Cyber Monday are behind us, the Christmas sales have started, and a lot of those countdown timers are still sitting on checkout pages. Some of them were never counting down to anything real.",
    keywords: ["dark patterns", "countdown timers", "fake urgency", "ecommerce UX", "checkout design", "UX design"],
    sections: [
      ["A timer that resets is not merchandising", [
        "A genuine deadline can be useful. If a price really changes at midnight, saying so helps people plan. The problem is the timer that is designed to feel like a deadline and then quietly continues.",
        "One warning sign is a countdown that hits zero and starts again. Another is a discount that is still there after the advertised end. You only find out by waiting, or by coming back later ([theconversation.com](https://theconversation.com/that-black-friday-countdown-says-the-sale-ends-in-ten-minutes-but-is-it-real-296501)).",
        "That is not a clever way to \"create urgency.\" It is a design choice to take away the time people need to think: to compare a price, to ask whether they need the thing at all, to decide without being rushed.",
      ]],
      ["Two ways to defend it", [
        "The merchandising argument says this is just how retail works. Sales have always had an end date. A ticking clock is a clearer version of a poster in a shop window. If people buy, the design did its job. Genuine limited offers, in this view, would be weaker without the pressure.",
        "The fairness argument says a real deadline can stay, and a timer that lies should not. Urgency is only honest when the offer actually ends.",
        "I'm with the second. I have no problem with a sale that has a real end. I have a problem with an interface that performs one.",
      ]],
      ["This is already a known design pattern, not a holiday quirk", [
        "Australia's competition regulator spent this sales period looking at countdown timers whose offers continue past the stated end date, along with other pressure tactics such as false low-stock claims ([accc.gov.au](https://www.accc.gov.au/media-release/accc-warns-against-misleading-%E2%80%98storewide%E2%80%99-or-%E2%80%98limited-time%E2%80%99-black-friday-sales-claims)). That action is Australian, not European or American. It still names the same pattern many checkout pages use everywhere.",
        "In the EU, the Digital Services Act already prohibits dark patterns on online platforms: deceptive design that impairs a person's ability to make a free and informed decision ([digital-strategy.ec.europa.eu](https://digital-strategy.ec.europa.eu/en/policies/digital-services-act)). Consumer authorities have also treated fake countdown timers as a specific problem: a timer that resets with the same offer still valid, or that expires while the offer remains ([commission.europa.eu](https://commission.europa.eu/topics/consumers/consumer-rights-and-complaints/enforcement-consumer-protection/sweeps_en)).",
        "So this is not a new trick that slipped through. It is a design pattern regulators can already describe in one sentence.",
      ]],
      ["If the deadline isn't real, don't put a clock on it", [
        "If I were reviewing a checkout this week, I would ask one question: what happens when the timer hits zero?",
        "If the price changes, the clock can stay. If the price does not change, the clock should not have been there.",
        { list: ["a real deadline can be written in plain language, and it should still be true tomorrow;", "a stock count can stay if it is actually the stock;", "a timer that resets, or a sale that continues after \"the end,\" is not merchandising. It is a misleading interface."] },
        "People don't need less time to decide. They need an honest one.",
      ]],
    ],
  },
  "every-job-application-is-a-small-hunger-games": {
    hideCover: true,
    date: "December 14, 2026",
    cover: { src: "/blog/every-job-application-is-a-small-hunger-games.jpg", alt: "A silver laptop on an emerald-green surface beside a white cup, hands on the keyboard, showing a Product Designer job application with three completed stages and a final round with 12 candidates remaining, one of them highlighted as You." },
    type: "Article",
    time: "3 min",
    title: "Every Job Application Is a Small Hunger Games",
    seoTitle: "Every Job Application Is a Small Hunger Games",
    intro: "Every time I apply for a job, the Hunger Games begin. The part I'm really good at is getting through: I pass the stages and reach almost the last phase. And then I remember that everyone else is just as good at it.",
    keywords: ["job search strategy","design careers","hiring for designers","skills-based hiring","job interviews","career strategy","product designer"],
    sections: [
      ["Everyone got good at the same thing", [
        "When every finalist is strong, the decision stops being about who is good. It becomes about who is a little better than the other one. Companies have more candidates and more time to think, so they compare small differences. Greenhouse's 2026 hiring data says only 32 of every 1,000 applications reach a first interview ([greenhouse.com](https://www.greenhouse.com/recruiting-benchmarks)). Getting far is already an achievement. It is still not the end.",
      ]],
      ["How I prepare", [
        "I prepare with AI. I adapt my CV to each role. I keep studying while I apply, and I ask friends to help me practice. None of this is a secret, and everyone is doing some version of it. That's the point: preparation is now the entry fee, not the advantage.",
      ]],
      ["Two ways to respond", [
        "One camp says the answer is to get even better at the interview: tighter answers, more practice, a sharper story. The other says ignore the noise, do excellent work, and the right role will find you.",
        "The first is necessary, and it is no longer enough. I already do that part. The second skips the fact that companies now compare very similar people.",
      ]],
      ["Choose your arena", [
        "So I don't think growth now means being a better designer. It means choosing better: which interviews are worth your time, which companies you actually want to work for, or, if you'd rather stay where you are, which role and which team you want to keep growing in. Being honest about that isn't only about fit. It's what makes you unique. The question is no longer \"are you a great designer?\" It's \"how do you make everything work in your favor?\"",
        { image: {"src":"/blog/every-job-application-is-a-small-hunger-games-volunteer.gif","alt":"Katniss Everdeen in a blue dress, surrounded by white-uniformed Peacekeepers and a crowd, shouting \"I volunteer as tribute!\" in a scene from The Hunger Games.","caption":"Picking your arena, the Katniss way. Scene from The Hunger Games (2012), via GIPHY.","width":480,"height":204} },
        "I'd rather pick my arena than be the most rehearsed person in a very large pile. May the odds be ever in your favor. I'd rather make my own.",
        "If something interesting is going on in your team, send me a message. And if you'd like to get in touch about a project, [contact me](/contact/?about=Every%20Job%20Application%20Is%20a%20Small%20Hunger%20Games).",
      ]],
    ],
  },
  "more-valued-than-our-jobs": {
    hideCover: true,
    date: "November 27, 2026",
    cover: { src: "/blog/more-valued-than-our-jobs.gif", alt: "An illustrated scene of a girl with warm brown skin and a high puff of dark hair, sitting on a green hill in a coral-red dress and yellow cardigan, hands on her heart, under a smiling sun, with flowers, floating hearts and butterflies, and hand-lettered “be grateful.” In the animation the sun’s rays pulse, hearts and butterflies drift, and sparkles twinkle." },
    type: "Article",
    time: "2 min",
    title: "This Year Taught Me We Are More Valued Than Our Jobs",
    intro: "Yesterday was Thanksgiving, and I took the moment to appreciate something this year has been teaching me: we are more valued than our jobs.",
    keywords: ["future of work", "career change", "gratitude", "work identity", "design careers", "AI and work"],
    sections: [
      ["The connection is being rewritten", [
        "A lot of people my age are redefining the connection they used to have with their work, and the values they grew up with. The industry is changing so abruptly that we have to readapt. When work keeps shifting that fast, it is easy to forget the smaller things that still hold.",
      ]],
      ["The small things we forget", [
        "Days like this are a good reminder of what I do not want to lose sight of.",
        "No matter your age, you are able to learn and change.",
        "Wherever you are, you are surrounded by people who support you.",
        "And we rarely give ourselves a moment to make mistakes and learn, once we understand that we need to make a change. That room matters.",
      ]],
      ["What AI taught me, without meaning to", [
        "This is not really an article about AI. But AI has been teaching me these things anyway, in an indirect way, and I have been more grateful for the people who are constantly around me, especially when it is harder to know what life, or the job industry, will expect from us tomorrow.",
        "I hope you also get a moment like that: to remember that you are more valued than your job, that you can still learn and change, and that you are not doing it alone.",
      ]],
    ],
  },


  "taste-won-the-vote": {
    hideCover: true,
    date: "December 1, 2026",
    cover: { src: "/blog/taste-won-the-vote.jpg", alt: "A silver laptop on a soft blush-pink surface beside a sage vase and a cream notebook, showing a blind design review titled Which is Better? with two versions of the same profile card: card A, by a designer, is a tasteful photo card whose Get In Touch button fails at 1.9:1 contrast, and card B, by an AI model, is plainer but passes at 16.8:1." },
    type: "Article",
    time: "3 min",
    title: "Taste Won the Vote. The Button Still Has to Be Readable.",
    seoTitle: "Taste Won the Vote. The Button Still Has to Be Readable",
    intro: "One line from Briana (Mazzio) May's HUMAN.md manifesto stayed with me this week: \"'Correct' is the lowest bar in the building. Step over it and keep walking.\" I agree with most of that manifesto. This is the line I'd push back on, and a new design benchmark shows why.",
    keywords: ["design taste", "accessibility", "AI design benchmark", "color contrast", "design careers", "AI product designer"],
    sections: [
      ["What the designers chose", [
        "Contra Labs built a design benchmark mostly from real client briefs and asked 35 professional designers to vote blindly between designs ([contralabs.com](https://contralabs.com/research/frontier-design-benchmark)). Every design was also graded on a rubric of 34 dimensions, such as type hierarchy, spacing and contrast.",
        "The designs made by human designers came sixth of 16 on that rubric, behind several AI models. They lost points for execution mistakes such as \"a button label too dark to read against its background.\" Designers still chose them in 74% of votes ([contralabs.com](https://contralabs.com/research/frontier-design-benchmark)).",
      ]],
      ["Two ways to read it", [
        "The taste reading says this proves the manifesto right ([human-md.ai](https://www.human-md.ai/)). People respond to tension, surprise and a point of view, and no rubric captures that. Correct is the floor; feeling is the job.",
        "The correctness reading says the button label was too dark to read. For someone with low vision, that design isn't less tasteful. It's unusable, and they never got a vote.",
        "I'm with the second reading, without giving up on the first. Taste is why people choose a product. Correct is what lets everyone use it. \"Correct\" isn't the lowest bar to step over; it's the floor everyone else is standing on.",
      ]],
      ["Why this matters more now", [
        "What stood out to me in those results is who did better on the checkable part. The best models scored higher than the human designs on the rubric, the part that looks at contrast, spacing and whether everything renders whole. And models are catching up on taste too: designers picked one model that is still in stealth over the human designs 20 times out of 28 ([contralabs.com](https://contralabs.com/research/frontier-design-benchmark)).",
        "That changes the excuse. For years, missing contrast or a cut-off label could pass as a deadline problem. If an AI can spot an unreadable button in seconds, shipping one is a choice. The designers who stand out won't be the ones who trade correctness for taste. They'll be the ones who bring the taste and refuse to let it cost anyone access.",
        "Working on accessibility in enterprise products taught me that the \"boring\" correct details are often the whole experience for someone. A person who can't read the button never sees the delight around it.",
      ]],
      ["A Friday note to self", [
        "In the spirit of HUMAN.md, here is the version I'd pin above my own desk:",
        { list: ["break rules on purpose, but never the ones that decide who can use the product;", "let AI check what can be checked, and spend my own time on what can't; and", "judge the work by the person who would struggle most with it."] },
        "Delight still matters. I want it in everything I design. I just want it standing on something solid.",
      ]],
    ],
  },
  "agent-optimizes-goal-is-the-design": {
    hideCover: true,
    date: "November 30, 2026",
    cover: { src: "/blog/agent-optimizes-goal-is-the-design.gif", alt: "An animated iPhone on a soft light-grey background showing an agent optimization app: a sage-green Goal: Reduce churn card with retention ticking up, guardrail chips Easy cancel, Clear consent and Accessible, a proposed change to hide the Cancel button that gets a red Blocked by guardrail badge, and a pull request marked Ready for review." },
    type: "Article",
    time: "3 min",
    title: "When an Agent Optimizes Your Product, the Goal Is the Design",
    seoTitle: "When AI Optimizes Your Product, the Goal Is the Design",
    intro: "Google's new Stitch Loop is a product agent that connects to your codebase and live metrics, proposes fixes and keeps working until your goals are met. Most of the conversation so far is about who approves its pull requests. I think the more important design decision happens earlier: what the loop is told to chase.",
    keywords: ["AI agents", "AI product design", "Stitch Loop", "guardrail metrics", "accessibility", "enterprise UX"],
    sections: [
      ["Two places to put the human", [
        "The first answer is the review. Every change arrives as a pull request, and nothing merges until a person approves it ([blog.google](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-loop/)). In this view, as long as someone signs off on each change, the product stays in good hands.",
        "The second answer is the goal. A loop optimizes \"toward the measurable outcomes you care about,\" and Google's own example of a custom loop is improving checkout conversion ([blog.google](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-loop/)). That is a design brief written as a number.",
        "I'm firmly in the second camp. A pull request review tells you whether a change is well built. It rarely tells you whether the agent was chasing the right thing in the first place. By the time a change reaches review, the decision about what \"better\" means has already been made.",
      ]],
      ["A number without guardrails will find the shortcut", [
        "Teams that run experiments already know this. Microsoft's experimentation team separates the metric you're trying to move from guardrail metrics, which \"measure aspects of the product that we don't want to degrade but won't necessarily improve,\" such as page load time, crash rate and abandonment rate. They also note that it's \"not uncommon\" for a change to improve one thing and cause unintended regressions in another ([microsoft.com](https://www.microsoft.com/en-us/research/articles/patterns-of-trustworthy-experimentation-during-experiment-stage/)).",
        "An agent working around the clock needs guardrails even more than a human team does, because it won't hesitate where a person would. Retention goes up if cancelling gets harder to find. Sign-ups go up if consent gets quieter. Each change can look reasonable in its own pull request.",
        "In the enterprise products I've worked on, the costly problems were rarely ugly screens. They were improvements to one number that quietly made the work harder for the people who use the product every day.",
      ]],
      ["Accessibility is an outcome, not a score", [
        "Stitch Loop comes with a built-in accessibility loop, and I welcome that. Contrast, missing labels and focus order are known problems that sit in backlogs for months. But automated checks only see part of the picture. When the UK government's accessibility team planted 142 barriers on a page and ran 13 automated tools, the best one fully detected 40% of them ([alphagov.github.io](https://alphagov.github.io/accessibility-tool-audit/)).",
        "So a loop that pushes an accessibility score up can still leave a screen-reader user lost in the flow. The goal has to be written as something a person can do, like \"someone using only a keyboard can complete checkout,\" not just a number a tool can raise.",
      ]],
      ["Write the goal before you turn the loop on", [
        "If agents are going to work on our products continuously, the most valuable thing a designer writes may be the goal itself:",
        { list: ["the outcome the loop should improve, phrased in terms of what users can do;", "the guardrails it must never trade away, such as easy cancellation, clear consent, accessibility and the design system;", "the evidence each pull request has to show, including who the change helps and who it could hurt; and", "the point where someone needs to talk to users before anything gets built."] },
        "The review step is useful. But an agent will only ever be as good as the goal it was given, and writing that goal is design work.",
      ]],
    ],
  },
  "tell-clients-how-you-use-ai": {
    hideCover: true,
    date: "November 26, 2026",
    cover: { src: "/blog/tell-clients-how-you-use-ai.jpg", alt: "A silver laptop seen from above on a cherry-red table beside a coffee cup and a pen, showing a freelance proposal page titled How I use AI on your project with three checked items and an Accept proposal button." },
    type: "Article",
    time: "3 min",
    title: "Tell Clients How You Use AI Before They Ask",
    intro: "Most freelancers use AI now. Far fewer talk about it with clients unless someone asks. I've come to believe that silence is a mistake, not because AI is something to confess, but because how we use it is part of what clients are buying.",
    keywords: ["AI disclosure", "freelance design", "AI in creative work", "client trust", "freelancing", "AI product designer"],
    sections: [
      ["The quiet habit", [
        "Envato surveyed 1,033 creative professionals, more than half of them freelancers or one-person businesses. Among those who use AI, 53% said they had used it on key client work without telling the client. Most saw no problem with that: 46% had done it and didn't think it needed disclosing, and only 7% felt uncomfortable. ([globenewswire.com](https://www.globenewswire.com/news-release/2026/11/10/3400033/0/en/beyond-the-hype-the-state-of-ai-in-creative-work-envato-s-second-annual-report-finds-ai-adoption-has-outrun-the-rules.html))",
        "A study of freelancers and clients presented at CHI found the same gap from both sides. 78.83% of the freelancers in the study reported using AI in their work. A quarter of clients (25.9%) expected workers to disclose AI use proactively, while fewer than one in ten workers (8.6%) said they would. ([arxiv.org](https://arxiv.org/abs/2603.07459))",
      ]],
      ["Two arguments", [
        "The case for staying quiet sounds reasonable: clients pay for results, not process. Nobody announces which software they used for a layout. If the work is good and on time, why does the method matter?",
        "The case for telling is about trust. Clients hand us their brand, their data and their users. The CHI researchers found that clients are far less confident than workers assume in recognizing AI-assisted work, and that they prefer proactive disclosure. ([arxiv.org](https://arxiv.org/abs/2603.07459))",
        "I take the second side, and for a practical reason more than a moral one. AI is not like a font choice. It affects where client information goes, what can be reused and how much of the work a person checked. Those are things a client would rather decide with you than discover later.",
      ]],
      ["Clients are not against AI", [
        "Here is what the silence misses: most clients aren't asking freelancers to avoid AI. In the same study, 81.25% of clients encouraged AI use in some form. The researchers also found that unclear or absent client AI policies left workers misreading what clients expected. ([arxiv.org](https://arxiv.org/abs/2603.07459))",
        "So the real risk isn't that disclosure costs you the project. The risk is that both sides guess, and guess differently.",
      ]],
      ["Disclosure as part of the offer", [
        "When I talk to a potential client, I'd rather explain my process up front: where I use AI to move faster, where I don't, and what I always check myself. In enterprise products, where accessibility, privacy and compliance matter, that conversation builds confidence early.",
        "It also helps clients see the right value. In the Envato survey, 49% of creatives said AI makes them faster, but only 7% said it has increased their earnings, and 18% said clients expect AI work to cost less. ([globenewswire.com](https://www.globenewswire.com/news-release/2026/11/10/3400033/0/en/beyond-the-hype-the-state-of-ai-in-creative-work-envato-s-second-annual-report-finds-ai-adoption-has-outrun-the-rules.html)) If clients only see speed, they'll price speed. If they see the judgment behind the work, they can value the judgment.",
        "A simple version is a short section in every proposal:",
        { list: ["what I use AI for, such as research summaries, first drafts or prototype variations;", "what I always do myself, such as final decisions, reviews and accessibility checks;", "how I handle your files and data; and", "an open invitation to set different rules for your project."] },
        "Telling clients how you use AI is not admitting a shortcut. It's showing them how you think, and that is the part of the work they can't get from a tool.",
      ]],
    ],
  },
  "missing-label-screen-reader-ai-agent": {
    hideCover: true,
    date: "November 24, 2026",
    cover: { src: "/blog/missing-label-screen-reader-ai-agent.jpg", alt: "A hand in a white knit sleeve holding a phone against a soft sky-blue background, showing a Lab report card where a focus ring outlines the dark Save report button, with a screen-reader label reading Button, Save report and a Delete report button below." },
    type: "Article",
    time: "3 min",
    title: "Are We Designing for AI Agents Most of the Time?",
    intro: "For years, accessibility has been framed as something we do for a specific group of users, often at the end of a project and often because of compliance. AI agents are changing that conversation, and I hope they change it in the right direction. More of what we build will be used by agents, but I don't think the answer is to design for them first. Design well for the people using a screen reader, and agents get a clear path too.",
    keywords: ["accessibility", "AI agents", "screen readers", "accessible design", "WCAG", "enterprise UX"],
    sections: [
      ["Agents read what screen readers read", [
        "Web agents often read a page through its accessibility tree: the list of roles and names that screen readers also use. A recent preprint puts it plainly: when a control has an accessibility defect, the agent sees the same gap a screen-reader user does. ([zenodo.org](https://doi.org/10.5281/zenodo.24045500))",
        "The study tested five small, local language models on fictional clinic pages. On pages without defects, the models chose the right button in 97% of runs. When a button had no accessible name, such as an icon without a label, they chose it in only 3–4% of runs, and in 9–12% of runs they picked a risky look-alike instead, like \"Delete report\" next to \"Save report\". ([zenodo.org](https://doi.org/10.5281/zenodo.24045500))",
        "It's one preprint with small models, so I don't read it as the final word. But the mechanism is easy to understand, and it matches what blind users have lived with for years.",
      ]],
      ["This is not a new problem", [
        "Missing names are not rare. The 2026 WebAIM Million report found empty buttons on 30.6% of the top one million home pages, empty links on 46.3%, and detected WCAG failures on 95.9%. ([webaim.org](https://webaim.org/projects/million/))",
        "And agents are not yet a reliable way around those barriers. In a three-week diary study with eight blind users, a screen-reader-accessible agent prototype reached a 52.5% success rate with the best model tested. ([aclanthology.org](https://aclanthology.org/2026.emnlp-main.1763.pdf))",
      ]],
      ["Two ways to respond", [
        "I see two responses forming. One says agents are the new users, so we should build a separate layer for them: special endpoints, or agent-friendly versions of the page. The other says we should fix the structure that is already there, because the accessibility tree is the interface both people and agents depend on.",
        "I'm with the second. A separate layer for machines would repeat the old mistake of treating accessibility as an add-on, a parallel version that drifts out of sync. A clear name on a button costs almost nothing, and it helps everyone who can't rely on the visual layout: a screen-reader user, a keyboard user, a voice-control user, and now an agent acting on someone's behalf.",
      ]],
      ["What this means for designers", [
        "Working on enterprise products has taught me that accessibility decisions are design decisions. They happen when we name a control, choose an icon, decide the order of a form or write an error message. They are not a final audit.",
        "That gives designers a clear place to start:",
        { list: ["name every control in the design spec, not only in the code;", "treat an icon-only button as a decision that needs a label, not a style;", "keep destructive actions where they can't be confused with safe ones; and", "test with a screen reader, because you are also testing what an agent will see."] },
      ]],
      ["The hopeful part", [
        "For a long time, accessibility advocates had to argue that people using assistive technology deserved better. They were right then, and they're right now. What's changing is that more people will feel the cost of a missing label, because the agents they rely on will fail on it too.",
        "Design for the person using a screen reader, and you've built the clearest map an agent can follow.",
      ]],
    ],
  },
  "ai-reads-feedback-designers-decide": {
    hideCover: true,
    date: "November 23, 2026",
    cover: { src: "/blog/ai-reads-feedback-designers-decide.jpg", alt: "A desktop monitor on a light oak desk against a warm sand wall, beside a lilac vase and notebook, showing a whiteboard titled Synthesis that maps raw user comments through a Does it matter? decision into themes, findings, a recommendation and an AI-generated design." },
    type: "Article",
    time: "3 min",
    title: "AI Can Read Every Comment. Someone Still Has to Decide What Matters.",
    seoTitle: "AI Can Read the Feedback. Designers Decide What Matters",
    intro: "Many new AI design tools carry the same promise: give the model all your user data, and it will figure out what to build. I understand why that sounds appealing. I don't think it's true, and the part it skips is the most valuable part of our work.",
    keywords: ["AI design", "UX research", "research synthesis", "AI product design", "product agents", "UX context"],
    sections: [
      ["The promise of skipping the middle", [
        "Product agents can now connect to a codebase and live metrics, suggest changes, build them, open a pull request for review, and keep working around the clock. ([blog.google](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-loop/)) The pitch is speed: less time between a signal and a shipped change.",
        "What disappears in that picture is the middle: reading the feedback, deciding which problems matter, and turning them into a clear recommendation. Some people see that step as overhead that AI can now absorb. Others see it as the actual design work. I'm firmly in the second group.",
      ]],
      ["What the research shows", [
        "Nielsen Norman Group tested this directly. They asked an AI model to design a flight-rebooking form and a checkout flow, once from about 100 raw user comments and once from synthesized findings and recommendations based on the same comments. The designs built from the synthesis met 77.9% of the scorecard criteria on average, compared with 69.5% for the raw comments. ([nngroup.com](https://www.nngroup.com/articles/raw-data-vs-synthesized-data/))",
        "One detail stayed with me. A few comments complained about loyalty miles. None of the designs generated from raw comments said whether the cancellation would affect passengers' miles. Every design generated from the synthesized research did. ([nngroup.com](https://www.nngroup.com/articles/raw-data-vs-synthesized-data/)) The data was there. What was missing was someone deciding it mattered.",
      ]],
      ["Why this is still the designer's job", [
        "Raw feedback describes problems. It rarely says what to build, and it doesn't tell you how a problem weighs against business needs, technical constraints or what the team has already tried. NN/g makes the same point: AI tools struggle with those tradeoffs without human guidance. ([nngroup.com](https://www.nngroup.com/articles/raw-data-vs-synthesized-data/))",
        "In enterprise products, I see this all the time. A single complaint can be the edge case that blocks hundreds of people, or noise from one unusual setup. Knowing the difference takes context that lives in conversations, history and judgment, not in a spreadsheet of comments.",
        "So I don't think AI makes synthesis obsolete. I think it makes synthesis more visible. When a design can be generated in seconds, the quality of what you feed the tool becomes the difference between a good design and a merely plausible one.",
      ]],
      ["Research now has two audiences", [
        "NN/g describes research artifacts as having two audiences now: your teammates and the AI tools used in the design process. ([nngroup.com](https://www.nngroup.com/articles/raw-data-vs-synthesized-data/)) That changes how I think about my own deliverables. A findings document is no longer something people read once in a meeting. It becomes the context that shapes what gets built.",
        "That is a hopeful shift for designers. The skill that is easiest to undervalue, deciding what matters and why, is the skill that improves everything AI produces.",
        "If you want to start this week:",
        { list: ["synthesize before you generate: a short, prioritized list of findings beats a folder of raw feedback;", "write recommendations, not only observations;", "keep the reasoning next to the decision, so the next person, or the next tool, understands it; and", "review agent suggestions against your findings, not only against the metric."] },
        "AI can read every comment. Our job is to decide which ones change the product.",
      ]],
    ],
  },
  "job-hunting-different-kind-of-hard": {
    hideCover: true,
    date: "November 20, 2026",
    cover: { src: "/blog/job-hunting-different-kind-of-hard.gif", alt: "A LinkedIn-style celebration card on a teal-blue background that starts with 'You applied' for a Product Designer and moves through Applied, Interview and Offer, ending on 'Starting a new position' with confetti." },
    type: "Article",
    time: "2 min",
    title: "Job Hunting Used to Be Hard. Now It's a Different Kind of Hard.",
    seoTitle: "Job Hunting Is Now a Different Kind of Hard",
    intro: "Looking for work has always been tiring. But it used to have a shape you could understand. You found a role, sent a résumé, maybe had two interviews, and you knew roughly where you stood. The rules weren't easy, but they were readable.",
    keywords: ["job search", "job hunting", "hiring 2026", "career change", "future of work", "human skills"],
    sections: [
      ["", [
        "Today the process feels different. It takes longer: in the U.S., the median time to hire went from 20 days in 2023 to 32 days in 2026. ([indeed.com](https://www.indeed.com/career-advice/news/how-to-stand-out-job-application)) The steps repeat, the requirements are often unclear, and a single posting can ask for what used to be three roles. AI raised the bar too. When a tool can handle the simple tasks, companies expect people to bring judgment, strategy and the ability to manage the whole process. The same pressure shows up in hiring: senior postings are growing while entry- and mid-level ones shrink. ([hiringlab.indeed.com](https://hiringlab.indeed.com/2026/11/18/experience-wanted-but-where-do-you-get-it/))",
        "So if you feel tired, it's not a personal failure. More than half of professionals are looking for a new job, and nearly 80% feel unprepared. ([linkedin.com](https://news.linkedin.com/2026/2026-Davos-Press-Release)) You're not behind. The process changed under everyone's feet.",
        "Here's the part I want to hold on to: the same shift that makes the search harder also makes some of us more valuable. If companies now want people who can think across roles, connect the dots and make good decisions, those are human skills. AI can draft, sort and summarize, but someone still has to understand the problem, choose a direction and take responsibility for it. That person is still you.",
        "What helps is to stop competing with AI on speed and start showing what it can't do. Talk about how you think, not only what you deliver. Show the decisions behind your work. And protect your energy, because a long search is a marathon, not a sprint.",
        "The search is harder than before. But the work that matters most is still human work, and there are companies looking for exactly that.",
      ]],
    ],
  },
  "ai-thinking-at-work": {
    hideCover: true,
    date: "November 18, 2026",
    cover: { src: "/blog/ai-thinking-at-work.jpg", alt: "A laptop on an orange desk against a magenta wall showing a document titled Q1 research plan beside an AI assistant panel that challenges the user's hypothesis." },
    type: "Article",
    time: "2 min",
    title: "AI May Change What It Means to Think at Work",
    intro: "The most important question about AI may not be what it can produce, but what parts of thinking we continue to practise ourselves.",
    keywords: ["generative AI", "critical thinking", "AI literacy", "future of work", "knowledge work", "human judgment"],
    sections: [
      ["AI is changing more than the task", [
        "Generative AI can help with drafts, summaries, research, analysis, and repetitive work. ([microsoft.com](https://www.microsoft.com/en-us/worklab/work-trend-index/agents-human-agency-and-the-opportunity-for-every-organization))",
        "That is the visible change. The less visible change is what happens before and after the output: how we define a problem, decide what matters, notice a weak assumption, and take responsibility for a conclusion.",
      ]],
      ["What the research suggests", [
        "A Microsoft Research and Carnegie Mellon study of 319 knowledge workers found that greater confidence in AI was associated with less self-reported critical-thinking effort. ([microsoft.com](https://www.microsoft.com/en-us/research/publication/the-impact-of-generative-ai-on-critical-thinking-self-reported-reductions-in-cognitive-effort-and-confidence-effects-from-a-survey-of-knowledge-workers/))",
        "This does not prove that AI inevitably weakens thinking. It does suggest that the way we use the tool matters. If AI becomes the first place we go before forming our own view, we may become faster at accepting answers without becoming better at evaluating them.",
      ]],
      ["AI literacy may be a form of judgment", [
        "LinkedIn's 2026 labor-market data shows that jobs requiring AI literacy grew 70% in a year in the U.S., as digital skills became a baseline in technical and non-technical roles. ([pulse.linkedin.com](https://pulse.linkedin.com/research-and-trends/publications/labor-market-report-2026)) The skill is not only learning how to write a better prompt.",
        "It may also include:",
        { list: ["knowing when a task needs human reasoning;", "checking whether an answer is supported;", "recognising when the context is incomplete;", "explaining what was changed and why; and", "keeping responsibility for the final decision."] },
      ]],
      ["A better relationship with the tool", [
        "One useful practice is to think first. Write a rough hypothesis before asking AI to respond. Then use it to challenge, compare, or expand your thinking rather than simply replace it.",
        "The strongest professionals may not be the ones who automate every sentence. They may be the ones who understand which work benefits from speed and which work benefits from attention.",
        "AI can give us more output. The responsibility is to make sure it also helps us produce better judgment.",
      ]],
    ],
  },
  "productivity-has-a-season": {
    hideCover: true,
    date: "November 17, 2026",
    cover: { src: "/blog/productivity-has-a-season.jpg", alt: "A tablet on a windowsill against a violet wall in low winter sunlight, showing a November calendar week with Deep work, Walk outside, Buffer and Team check-in blocks and a 17:58 sunset." },
    type: "Article",
    time: "2 min",
    title: "When Productivity Has a Season",
    intro: "Weather and daylight do not determine our abilities, but they can influence the conditions in which our abilities are available.",
    keywords: ["productivity", "seasonal affective disorder", "daylight", "sleep", "work engagement", "wellbeing at work"],
    sections: [
      ["The calendar is not neutral", [
        "There are periods of the year when the same workload feels different.",
        "The days become shorter. Morning light changes. Sleep may shift. Motivation can feel less reliable, and tasks that seemed manageable a few months earlier begin to require more effort.",
        "It is easy to interpret this as a personal failure. It may be more accurate to recognise that human energy is not constant across every season.",
      ]],
      ["What the research tells us", [
        "Seasonal affective disorder is a real, recurring form of depression, and persistent changes in mood, sleep, appetite, or interest deserve professional support. But not every seasonal change is a diagnosis. ([nimh.nih.gov](https://www.nimh.nih.gov/health/publications/seasonal-affective-disorder))",
        "Research has connected reduced daylight with changes in sleep timing and alertness. ([pubmed.ncbi.nlm.nih.gov](https://pubmed.ncbi.nlm.nih.gov/33089157/)) A study of employees also found that the transition to daylight saving time reduced work engagement for a period afterwards, partly through sleep quality. ([pubmed.ncbi.nlm.nih.gov](https://pubmed.ncbi.nlm.nih.gov/37453904/))",
        "The evidence does not mean that weather excuses every difficult day. It does suggest that context matters.",
      ]],
      ["When 20% is your 100%", [
        "Some days, doing 20% of your usual output is 100% of the capacity available to you.",
        "That is not a permanent identity. It is information.",
      ]],
      ["What adjustment can look like", [
        { list: ["Put demanding work where your energy is usually strongest.", "Get outside in daylight when possible, especially earlier in the day.", "Define the minimum viable version of an important task.", "Leave space between demanding activities instead of filling every minute.", "Ask for support when low mood or exhaustion persists."] },
      ]],
      ["A more humane definition of performance", [
        "Good performance is not proving that every season feels the same.",
        "It is learning how to work with the season, health, and capacity that are actually present. We do not need to become less ambitious. We may need to become more precise about what ambition requires from us on a particular day.",
      ]],
    ],
  },
  "technology-shaping-our-mondays": {
    hideCover: true,
    date: "November 16, 2026",
    cover: { src: "/blog/technology-shaping-our-mondays.jpg", alt: "A smartphone on a white dock against a bright coral-red wall, its Monday 7:58 lock screen stacked with weekend notifications from Slack, Outlook, Calendar, Jira, Teams and a reminder." },
    type: "Article",
    time: "2 min",
    title: "The Technology We Notice Least May Be Shaping Our Mondays",
    intro: "As technology changes the way we work, it also changes the way we begin, end, and recover from work – often without us noticing.",
    keywords: ["notifications", "burnout", "digital wellbeing", "work-life boundaries", "technostress", "future of work"],
    sections: [
      ["Monday starts before Monday", [
        "For many people, Monday does not begin when they open their laptop.",
        "It begins with the messages that arrived over the weekend, the reminders that appeared overnight, the unfinished tasks that remained visible, and the quiet pressure to respond before the week has properly started.",
        "Technology has made work more accessible. It has also made it harder to tell when work is finished.",
      ]],
      ["The hidden cost of constant access", [
        "The problem is not that every notification is important. The problem is that each one asks for a small decision: should I read this, answer this, remember this, or return to what I was doing?",
        "Research on workplace technology suggests that frequent techno-induced interruptions are associated with stronger burnout symptoms. ([pubmed.ncbi.nlm.nih.gov](https://pubmed.ncbi.nlm.nih.gov/37948193/)) Research on notifications also points to effects on strain and performance, although those effects vary between people and situations. ([academic.oup.com](https://academic.oup.com/joh/article/65/1/e12408/7479297))",
        "The wider lesson is not that technology is harmful. It is that convenience does not remove the need for boundaries.",
      ]],
      ["Faster work can still feel heavier", [
        "A person can complete more tasks and still feel less in control of their attention.",
        "This is why a high-energy Monday can become a heavy one. The energy is spent reacting before there has been time to decide what deserves it.",
      ]],
      ["Questions worth asking", [
        { list: ["Which messages require action, and which only create awareness?", "What would happen if the first hour of Monday belonged to one meaningful outcome?", "Which tools are supporting my priorities, and which tools are setting them?"] },
      ]],
      ["A more sustainable start", [
        "The answer may be simple, even if it is not always easy: begin with one priority, delay non-urgent notifications, create response windows, and write down unfinished work before the weekend begins.",
        "Recovery is not separate from performance. It is one of the conditions that makes performance possible.",
        "The aim is not to use less technology at all costs. It is to make sure technology supports the rhythm of our work instead of quietly becoming the rhythm of our lives.",
      ]],
    ],
  },
  "toothbrush-knows-what-to-sell-you": {
    hideCover: true,
    date: "November 13, 2026",
    cover: { src: "/blog/toothbrush-knows-what-to-sell-you.jpg", alt: "A yellow laundry room with a monitor showing an online store that says the brush head is almost worn out, beside a white washing machine with a toothbrush on top." },
    type: "Article",
    time: "3 min",
    title: "When Your Toothbrush Knows What to Sell You",
    intro: "You buy a toothbrush. A few months later, it knows when the head is wearing out and can help order a new one.",
    keywords: ["smart devices", "surveillance pricing", "privacy", "product design", "personalized marketing", "AI UX"],
    sections: [
      ["", [
        "That can save you a trip to the store. It also means that something you do half-asleep before breakfast can become a signal to sell you something.",
        "Philips says its Sonicare app can track brush-head wear and alert you when it’s time to replace it. If you opt into Smart Reorder, Philips shares limited device and wear data with Amazon so it can fulfill the reorder. ([philips.com](https://www.philips.com/a-w/sonicare-app.html)) I can see why someone would turn that on. I’m also interested in what happens when the same idea spreads to the other things we use every day.",
        "Samsung says its AI OptiWash cycle can detect the type, weight, and soil level of a load to choose a wash cycle. ([samsung.com](https://www.samsung.com/us/support/answer/ANS10001016/)) That gives the machine a reason to sense what’s in the drum. Now imagine a washer that also uses your laundry habits to decide when to offer you more detergent. That’s a hypothetical example, but it’s worth asking where you’d draw the line. Would you want the reminder? Would you want the machine to choose which brand to recommend?",
      ]],
      ["What to sell you, and when", [
        "Marketing software already makes decisions like this about timing. Klaviyo says it uses past opens, clicks, and orders to predict the hour each recipient is most likely to open a message, click, or buy. ([klaviyo.com](https://help.klaviyo.com/hc/en-us/articles/45231714007323)) The U.S. Federal Trade Commission also found that companies can use signals such as browsing history and location to tailor prices and promotions. ([ftc.gov](https://www.ftc.gov/news-events/news/press-releases/2025/01/ftc-surveillance-pricing-study-indicates-wide-range-personal-data-used-set-individualized-consumer)) A business can use what it knows about you to decide what to offer, when to send it, and which deal you see.",
        "There’s also a precedent for selling data from a device in your home. In 2017, Vizio settled charges that it collected viewing histories from 11 million smart TVs without informed consent. The FTC alleged that Vizio sold this information to third parties, who used it in part to target ads across devices. ([ftc.gov](https://www.ftc.gov/news-events/news/press-releases/2017/02/vizio-pay-22-million-ftc-state-new-jersey-settle-charges-it-collected-viewing-histories-11-million)) Think about what that means from the couch. You bought a TV to watch a show. What you watched could help determine which ad followed you to another screen.",
        "As a designer, I’d want to make the commercial choice visible when someone sets up the device. Let me turn on brushing feedback and decide separately whether I want product offers, automatic reorders, or data sharing with another company. Each of those choices changes what I’m agreeing to. I’d want those settings to be as easy to find later as they were during setup.",
        "A timely reminder can be useful. I also know how easy it is to think I need something once it shows up at the right moment. As more everyday objects learn our habits, brands get more chances to pick that moment for us.",
        "**If the things you already own can learn when you’re most likely to buy, how much of what you buy next will come from a need you noticed yourself?**",
      ]],
    ],
  },
  "where-senior-designers-come-from": {
    hideCover: true,
    date: "November 11, 2026",
    cover: { src: "/blog/where-senior-designers-come-from.jpg", alt: "Hands in a yellow sweater hold a laptop against a bright blue sky, showing a bank account screen with floating cards asking 'Why this component?' and 'Where would this fail?'" },
    type: "Article",
    time: "3 min",
    title: "If AI does the junior work, where do senior designers come from?",
    intro: "A senior designer notices that a familiar component is wrong for the situation.",
    keywords: ["junior designers", "design judgment", "AI UX", "design education", "mentorship", "design process"],
    sections: [
      ["", [
        "They ask what happens when permissions change. They challenge a requirement because it conflicts with something users consistently misunderstand. They recognize when a polished screen hides an unresolved decision.",
        "That judgment has a history.",
        "It develops through making decisions, seeing consequences, receiving feedback, and trying again. Some of those learning opportunities are hidden inside work that looks repetitive from the outside.",
        "Assembling screens from a design system can teach someone how components behave, where patterns break, and which exceptions are justified. If AI takes over the assembly, teams need to decide how that learning will happen.",
        "This is a concern worth examining, but the evidence does not justify saying AI inevitably prevents designers from developing expertise.",
        "A 2026 study published in Design Science examined ideation with 35 UX design students. It reported convenience and speed alongside signs of reduced cognitive engagement and potential risks to creative confidence. The study used ChatGPT 3.5 in a specific educational setting. It does not establish the long-term effects of current AI tools on professional designers. ([cambridge.org](https://doi.org/10.1017/dsj.2026.10060))",
        "NN/g makes a related argument in its article on compressed design processes: experienced practitioners can draw on accumulated knowledge when moving quickly. Less experienced designers have had fewer opportunities to build that knowledge. This is professional guidance, not proof that AI causes skill loss. ([nngroup.com](https://www.nngroup.com/articles/design-process-isnt-dead/))",
        "For me, the practical implication is to redesign learning alongside the workflow.",
        "Suppose a junior designer uses AI to generate an account settings flow. Reviewing whether the screens look consistent is only part of the assignment.",
        "Ask them to explain why a particular component fits. Have them identify a situation where it would fail. Let them observe someone attempting the task. Then discuss what they would change and why.",
        "The generated output becomes material for investigation.",
        "I would build junior assignments around a complete feedback cycle:",
        { list: [
          "Frame a small problem using real evidence.",
          "Propose an approach and explain the assumptions.",
          "Use AI where it helps explore or produce the work.",
          "Test the result with users, colleagues, or assistive technology.",
          "Revise it and explain what changed their thinking.",
        ]},
        "Pairing matters here. “Review the AI output” is a weak instruction if someone has not yet learned what to look for. A more useful session makes an experienced designer’s reasoning visible: why a state is missing, why a pattern is inappropriate, or why an apparently minor interaction creates a larger problem.",
        "Junior designers should also retain ownership of meaningful decisions. Giving them only cleanup work after the interesting choices have been made limits what they can learn, regardless of which tools the team uses.",
        "Teams can evaluate development by looking beyond output volume. Can the designer explain trade-offs? Recognize unsupported assumptions? Change direction when evidence contradicts the original idea? Apply feedback to a different problem?",
        "Those are opportunities to practice judgment.",
        "If AI reduces the time spent producing screens, teams have a choice about where that time goes. Some of it should go toward helping less experienced designers understand the decisions behind what they produce.",
      ]],
    ],
  },
  "design-the-way-out": {
    hideCover: true,
    date: "November 10, 2026",
    cover: { src: "/blog/design-the-way-out.jpg", alt: "A laptop on a desk against a sage green wall showing a support chat with a focused 'Talk to a person' button." },
    type: "Article",
    time: "3 min",
    title: "Design the way out before the chatbot's personality",
    intro: "Imagine asking a support chatbot to fix a problem and receiving the same answer three times.",
    keywords: ["chatbot accessibility", "European Accessibility Act", "WCAG", "conversational design", "human handoff", "AI UX"],
    sections: [
      ["", [
        "You explain it differently. It offers the same help article. You ask for a person, but the conversation keeps going.",
        "Now imagine the alternative contact option cannot be reached with a keyboard. Or the transfer happens visually, without a screen reader announcing it. Or the chat expires while you are still writing.",
        "The problem has moved beyond answer quality. The service has made it difficult to get help.",
        "That is why I would design the way out before polishing the chatbot’s personality.",
        "The legal context needs precision. The European Accessibility Act applies to specified products and services, with exemptions and qualifications. It does not mean every chatbot is automatically covered, or that every business must provide a live human agent. For covered services, however, its requirements include accessible websites and related online applications. It also addresses accessible communication about service accessibility through support services where available. ([eur-lex.europa.eu](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32019L0882))",
        "An accessible alternative to the bot is therefore a design decision that must be considered within the whole service, rather than treated as a decorative link.",
        "Start with discoverability.",
        "People should be able to understand their options without guessing a phrase that unlocks escalation. If human support is available, make that route clear. If it is unavailable, explain when it returns and offer an alternative that actually works.",
        "Then test the interaction.",
        "Can someone reach and activate the contact option using a keyboard? Can they leave the chat widget and continue using the page? W3C’s keyboard accessibility guidance addresses both operating functionality and avoiding keyboard traps. ([w3.org](https://www.w3.org/WAI/WCAG21/Understanding/keyboard), [w3.org](https://www.w3.org/WAI/WCAG21/Understanding/no-keyboard-trap))",
        "Next, make the transition understandable.",
        "“Connecting you” and “Your request has been submitted” communicate different outcomes. A person needs to know whether they are waiting, finished, or expected to do something else. Relevant status messages should be available to assistive technologies without unnecessarily moving focus or interrupting the task. ([w3.org](https://www.w3.org/WAI/WCAG21/Understanding/status-messages))",
        "Time deserves equal attention. A person may need longer to read a response, use an alternative input device, or explain a complicated problem. WCAG’s Timing Adjustable criterion addresses content-imposed time limits through options to disable, adjust, or extend them, subject to defined exceptions. ([w3.org](https://www.w3.org/WAI/WCAG21/Understanding/timing-adjustable.html))",
        "Finally, consider what crosses the handoff.",
        "My recommendation is to let people review a short summary before sharing it with another support channel. Explain what will be transferred. Avoid making them repeat the whole conversation when the service can responsibly preserve that context.",
        "These details also change how a team should evaluate success. A low escalation rate is ambiguous: the bot may have solved the problem, or people may have given up.",
        "I would examine successful resolution, failed handoffs, repeated attempts to reach support, and whether people can complete the journey with assistive technology.",
        "A chatbot can be helpful and still reach its limits. The experience should remain usable when that happens.",
      ]],
    ],
  },
  "prototype-connections-code": {
    hideCover: true,
    date: "November 9, 2026",
    cover: { src: "/blog/prototype-connections-code.jpg", alt: "Warm peach background with prototype connection lines flowing into a code panel on a design canvas." },
    type: "Article",
    time: "3 min",
    title: "What have we decided, and what is the agent guessing?",
    intro: "A prototype can look convincing while leaving most of the experience undecided.",
    sections: [
      ["", [
        "The main action works. The confirmation screen appears. Everyone understands the idea.",
        "But what happens when the request fails? When someone goes back to change an answer? When there is nothing to display?",
        "Those questions become more important when AI uses the prototype to generate working behavior.",
        "On November 3, Figma announced that its agent can read prototype connections and interactions when creating code layers from design frames. Those connections now provide context for generation. Code layers remain in open beta. ([figma.com](https://www.figma.com/release-notes/))",
        "That is a useful change. It also gives prototype decisions more weight.",
        "A connection between two screens communicates an expectation: this action should lead here. A missing connection leaves that expectation unstated. The agent might fill the gap, but the result is an assumption someone still needs to examine.",
        "My interpretation is that this makes prototypes more valuable as reviewable descriptions of behavior. It does not turn them into complete specifications automatically.",
        "Consider a simple appointment flow.",
        "Someone chooses a time, enters their details, and confirms. The happy path takes three screens. But the appointment might become unavailable before confirmation. A slow connection might leave the person unsure whether the booking succeeded. Going back might erase information they have already entered.",
        "These situations determine whether the experience feels dependable. They deserve the same attention as the confirmation screen.",
        "Before generating code, I would review the flow through a few practical questions:",
        { list: [
          "What happens while the system is working?",
          "What can fail, and how does someone recover?",
          "Can someone go back without losing their progress?",
          "What appears when there is no data?",
          "Which decisions are still unresolved?",
        ]},
        "Accessibility needs additional attention. A visual connection does not, by itself, specify keyboard behavior, semantic structure, screen reader announcements, or where focus moves after a dialog closes. Those expectations need explicit definition and testing in the working interface.",
        "Figma’s workflow example also describes code layers as a shared space for comparing interactive alternatives and refining ideas together. That creates an opportunity to review actual behavior earlier, while decisions are still easy to change. ([figma.com](https://www.figma.com/blog/workflow-lab-build-with-code-on-the-canvas-using-the-figma-agent-and-code-layers/))",
        "I would use that opportunity to make uncertainty visible. Mark a flow as exploratory. Record which states it covers. Identify the assumptions that require validation.",
        "There is no need to prototype every possible situation before learning anything. There is a need to distinguish an intentionally narrow experiment from an experience that is ready to implement.",
        "When prototype connections become input for code, a useful review question is: What behavior have we actually decided, and what are we leaving the agent to guess?",
      ]],
    ],
  },
  "everyone-can-design": {
    hideCover: true,
    date: "November 6, 2026",
    cover: { src: "/blog/everyone-can-design.jpg", alt: "Over-the-shoulder view of a laptop showing a design tool with a Quality check list: Purpose, Hierarchy, Accessibility, Consistency, Feedback." },
    type: "Article",
    time: "5 min",
    title: "Everyone Can Design Now. But How Do You Know If Your Design Is Good?",
    intro: "AI is making design more accessible than ever. The next challenge is learning how to evaluate what we create.",
    sections: [
      ["", [
        "Canva’s recent introduction of [Brush](https://www.canva.com/newsroom/news/canva-brush/) has brought another interesting conversation to the surface: as AI tools become more capable, the distinction between professional designers and people who simply need to create something is becoming less obvious.",
        "Today, a business owner can build a brand identity, a marketing professional can develop campaign materials, and someone with no formal design background can create a website or prototype an application.",
        "I see this as a positive development. Making creative tools more accessible gives more people the opportunity to communicate ideas, experiment, and solve problems independently.",
        "But there’s one part of the conversation I think deserves more attention.",
        "Creating a design and understanding whether that design works are two different skills.",
        "AI can help us explore visual directions, organize information, and generate polished results. What it cannot guarantee is that those results are appropriate for the audience, accessible, or effective at achieving their intended purpose.",
        "And that’s where design knowledge becomes valuable.",
        "The good news is that you don’t need a design degree to start developing that knowledge. Design principles can be learned, practiced, and applied by anyone willing to look beyond aesthetics.",
        "So, whether you’re using Canva, Figma, or an AI-powered tool to create something, here are five questions that can help you evaluate your design decisions.",
      ]],
      ["1. Is the purpose of your design immediately clear?", [
        "Before evaluating colors, typography, or layout, consider what your design is trying to accomplish.",
        "Is it informing someone, encouraging an action, explaining a process, or helping a user make a decision?",
        "A visually appealing design can still fail if the person looking at it doesn’t understand its purpose.",
        "Try this: Show your design to someone unfamiliar with the project for five seconds. Then ask what they think it’s communicating.",
        "If their interpretation is significantly different from your intention, you may need to revisit the message or visual hierarchy.",
      ]],
      ["2. Does the visual hierarchy guide attention?", [
        "Good design doesn’t require every element to compete for attention.",
        "Typography, spacing, contrast, and positioning help communicate which information matters most and how different elements relate to one another.",
        "One common mistake when using design templates or AI-generated layouts is giving too many elements equal visual importance.",
        "The result might look attractive but feel overwhelming.",
        "Try this: Look at your design from a distance, or reduce its size. What catches your attention first?",
        "Is that the information you want people to notice?",
        "If not, consider adjusting the size, contrast, or placement of your elements before adding anything new.",
      ]],
      ["3. Can people actually use and understand it?", [
        "Accessibility is one of the most important aspects of design, and it’s often overlooked when the focus is primarily on visual results.",
        "Small text, insufficient contrast, unclear labels, or interactions that depend entirely on color can create unnecessary barriers.",
        "A design should not only look good on the screen where it was created. It should remain understandable and usable in different contexts.",
        "Try this: Check your text contrast, readability, and information structure. If you’re designing an interactive experience, also consider keyboard navigation and screen reader accessibility.",
        "You don’t need to become an accessibility expert overnight. Start by learning the fundamentals and incorporating them into your process.",
      ]],
      ["4. Are your design decisions consistent?", [
        "Consistency helps people understand and navigate experiences without having to relearn patterns.",
        "Imagine a website where every button looks different, headings follow different styles, and spacing changes unpredictably between sections.",
        "Even if every individual element looks polished, the experience may feel disconnected.",
        "This is particularly relevant when using AI to generate multiple screens, layouts, or design variations.",
        "Try this: Review your design for repeated elements. Are typography, spacing, colors, and interaction patterns being used consistently?",
        "A small set of intentional decisions is often more effective than a collection of individually impressive elements.",
      ]],
      ["5. Have you validated your assumptions with someone else?", [
        "One of the most valuable things I’ve learned throughout my experience in product design is that understanding your own design doesn’t mean everyone else will.",
        "When we create something, we already know how it’s supposed to work. We understand the terminology, the context, and the intended actions.",
        "Our audience doesn’t necessarily have that information.",
        "That’s why feedback matters.",
        "Try this: Ask someone who represents your intended audience to interact with your design without explaining it first.",
        "Observe where they hesitate, what they misunderstand, and what they do naturally.",
        "You don’t always need a formal research study to discover opportunities for improvement. Even a simple conversation can reveal assumptions you hadn’t questioned.",
      ]],
      ["Design is a skill you can continue developing", [
        "I don’t believe the increasing accessibility of design tools diminishes the importance of professional designers.",
        "I think it creates an opportunity for more people to understand what design actually involves.",
        "AI can accelerate execution, generate alternatives, and make experimentation easier. But understanding user needs, evaluating trade-offs, and recognizing whether something solves the intended problem are skills worth developing independently of the tools we use.",
        "And those skills aren’t exclusive to people with a design title.",
        "A marketer who understands visual hierarchy can communicate more effectively. A founder who considers accessibility can make more inclusive decisions. A product manager who understands usability can collaborate more effectively with designers and engineers.",
        "The opportunity isn’t just to make everyone capable of creating designs. It’s to make more people capable of making thoughtful design decisions.",
        "So, the next time you generate a design with AI, don’t stop at asking whether it looks good.",
        "Ask whether it communicates clearly, supports its audience, works consistently, and achieves its purpose.",
        "That’s where learning to design really begins.",
        "As AI makes design tools available to everyone, which design skill do you think is becoming the most important to learn?",
      ]],
    ],
  },
  "when-your-job-stops-being-your-whole-identity": { date: "November 4, 2026", cover: { src: "/blog/when-your-job-stops-being-your-whole-identity.png", alt: "Illustrated woman walking from a home workspace into a bright landscape, representing a life beyond work identity." }, type: "Article", time: "7 min", title: "When Your Job Stops Being Your Whole Identity", intro: "As technology, expectations, and work structures change, many people are rethinking what their jobs are supposed to mean and how much of their identity should depend on them.", sections: [["The job is still meaningful", "For a long time, many of us were taught to answer a simple question with our job title: What do you do? The answer often became more than an occupation. It became an identity, a source of status, a measure of progress, and sometimes the main definition of a successful life. But that relationship is changing. Not necessarily because people have stopped caring about their work. In many cases, they are asking better questions."], ["Questions people are asking", [{ list: ["Does this job give me energy or only consume it?", "What am I learning?", "Do I believe in the purpose behind the work?", "Can I build a life outside my role?", "If my job changes tomorrow, who am I beyond my title?"] }]], ["Work still matters, but not in the same way", "Research suggests that work still matters deeply. Pew found that 39% of U.S. workers say their job or career is extremely or very important to their overall identity. In a 17-country study, work was one of the most common sources of meaning in life, with a median of 25% mentioning their occupation or career. In Spain, the figure was 40%. So the answer is not that people no longer want meaningful work. The deeper change is that fewer people want work to be the only place where meaning comes from."], ["The job itself is being redesigned", "At the same time, the job itself is being redesigned. The World Economic Forum estimates that structural changes could affect 22% of today’s formal jobs by 2030, while nearly 40% of the skills required at work are expected to change. The International Labour Organization’s research on generative AI also points more toward job transformation than simple replacement, but with important consequences for autonomy, coordination, and job quality. People are not only looking for motivation inside existing jobs. They are trying to understand what a job will mean when the tasks, tools, and expectations keep changing."], ["Motivation may be moving from status to agency", "For some, motivation used to come from mastery: becoming the expert, earning the promotion, and building a long career in one direction. For others, it came from stability: knowing what their role was and what they could expect from it. Today, motivation may increasingly come from agency."], ["What agency can look like", [{ list: ["The ability to learn continuously.", "The freedom to make decisions.", "The opportunity to work on problems that matter.", "The feeling that technology supports, rather than diminishes, human contribution.", "The possibility of having a life that is not postponed until retirement."] }]], ["This is not a rejection of ambition", "This is not a rejection of ambition. It is a broader definition of ambition. Success may still mean building expertise or leading teams. It may also mean protecting health, making time for family, contributing to a community, or creating space for interests that do not produce a measurable business result."], ["What role should work play in my life?", "For one person, work may be central. For another, it may be one part of a life built around family, community, creativity, learning, or service. Neither approach is automatically more committed or more valuable."], ["The problem is not always motivation", "The real problem begins when organizations continue to expect identity-level loyalty while offering task-level relationships: limited development, weak management, little autonomy, and unclear purpose. People are not necessarily becoming less motivated. They may be becoming more selective about where they invest their motivation."], ["A job can matter without becoming everything", "As jobs evolve, companies will need to rethink what they offer employees. Salary will remain important. Security will remain important. But so will the quality of the working environment, the ability to grow, the trust given to employees, and the space to remain a whole person outside the organization. For individuals, the challenge is different. We may need to build identities that are strong enough to survive a career change. A job can be meaningful without being our entire life. It can be part of who we are without becoming the answer to who we are."], ["A better question", "That may be one of the most important transitions happening in work today: moving from asking, 'How can my job give my life meaning?' to asking, 'How can my work support the life and the person I am trying to build?'"], ["Sources", [{ list: ["[How Americans View Their Jobs](https://www.pewresearch.org/social-trends/2023/03/30/how-americans-view-their-jobs/), Pew Research Center", "[Meaning in Life Across 17 Advanced Economies](https://www.pewresearch.org/wp-content/uploads/sites/20/2021/11/PG_11.18.21_meaning-in-life_fullreport.pdf), Pew Research Center", "[The Future of Jobs Report 2025](https://www.weforum.org/publications/the-future-of-jobs-report-2025/2-jobs-outlook), World Economic Forum", "[Impact of GenAI on Jobs, Productivity and Work Organization](https://www.ilo.org/publications/impact-genai-jobs-productivity-and-work-organization-review-empirical), International Labour Organization", "[State of the Global Workplace](https://www.gallup.com/workplace/645416/key-insights-global-workplace.aspx), Gallup"] }]]] },
  "ai-job-search-advantage": { date: "November 3, 2026", cover: { src: "/blog/ai-job-search-advantage.png", alt: "Laptop and phone showing an AI-assisted job search dashboard beside a notebook and coffee on a pink desk." }, type: "Article", time: "8 min", title: "How to Use AI to Gain an Advantage in Your Job Search", intro: "Companies are already using AI to gain an advantage in the hiring process. Candidates should be able to use it to understand the market, communicate their value clearly, and focus their energy on the opportunities that matter most.", sections: [["Use AI to understand how the market is changing", "The job market does not stay still. New roles appear, old roles disappear, companies change their priorities, and job descriptions evolve as new skills become more important. Instead of checking job boards only when you urgently need a new role, use an AI assistant to review the market regularly. Every three or four weeks, compare current job postings with previous ones and look for changes in titles, responsibilities, tools, and requirements. This can reveal patterns that are difficult to notice when reviewing individual listings. You may discover that companies are increasingly looking for AI workflow experience, research skills, technical fluency, strategic thinking, or the ability to work across product and engineering teams. That information can help you decide what to highlight in your CV, which skills to develop, and which roles are worth pursuing."], ["Adapt your CV for the opportunity", "A single CV is unlikely to communicate your experience equally well for every position. This does not mean creating a different professional identity for every job. It means making the most relevant evidence easier for the reader, or the screening system, to find. An AI assistant can compare your CV with a job description and help identify which projects are most relevant, where your achievements need clearer outcomes, and which parts of your experience may be difficult to understand. It can also help you recognize missing keywords, rewrite vague descriptions, and make your professional impact more visible. Every suggestion needs to be reviewed carefully. AI should never invent achievements, add skills you do not have, or turn your CV into a collection of keywords. The goal is to present your actual experience with greater clarity and relevance."], ["Prepare for AI-mediated interviews", "If a company uses an automated assessment or video interview as part of its process, AI can also help you prepare. Use it to review the job description, identify likely questions, practice concise answers, and check whether your examples demonstrate the skills the company is asking for. It can help you rehearse how to explain your experience clearly when you have limited time and no human interviewer reacting to your answer. Preparation should not turn your responses into a performance written by a machine. The examples, decisions, and lessons need to come from your actual experience. AI can help you structure your answer. It cannot replace your judgment, your communication style, or the credibility that comes from speaking about work you genuinely did."], ["Research the people behind the opportunity", "A job search is not only about submitting applications. It is also about understanding the people and teams connected to the role. AI can help organize publicly available information about hiring managers, design leaders, recruiters, former employees, and people working in similar positions. It can help you identify possible connections and prepare relevant questions before reaching out. Do not automate hundreds of connection requests or send generic messages at scale. Use AI to support your research and prepare a message, but review and send it yourself. A strong message should be specific, respectful, and connected to something real about the person, the company, or the role."], ["Use every advantage available to you", "The hiring process is becoming more automated, but candidates do not have to approach it manually. AI can help you monitor opportunities, understand market changes, adapt your CV, prepare for assessments, research companies, and organize professional conversations. The strategy still belongs to you. Use AI to make your experience easier to understand, not to misrepresent it. Use it to move faster, not to become less thoughtful. Use it to create better opportunities for human conversations, not to avoid them. The goal is not to apply everywhere. The goal is to understand the market better, communicate your value more clearly, and focus your energy on the opportunities and relationships that matter most."]] },
  "ai-fatigue-cognitive-load": { hideCover: true, date: "November 1, 2026", cover: { src: "/blog/ai-fatigue-cognitive-load.jpg", alt: "A woman reviewing several AI-generated decision cards on a laptop against a purple background." }, type: "Article", time: "7 min", title: "AI Fatigue: When Easier Thinking Creates More Mental Work", intro: "AI can make work faster while quietly increasing the number of decisions people must make. This article explores AI fatigue, cognitive overload, and how better human-AI design can protect attention and judgment.", sections: [["The hidden workload of AI", "AI does not remove cognitive work. In many cases, it changes the type of cognitive work people perform. Instead of creating one initial draft, the user evaluates several drafts. Instead of searching for one answer, the user compares multiple plausible answers. Instead of completing one task, the user manages prompts, revisions, approvals, and corrections. The work becomes less about producing an output and more about supervising a system."], ["What AI fatigue means", "AI fatigue is more than screen fatigue. It can include cognitive overload, emotional strain, physical exhaustion, and disengagement from the activity itself. It may occur when people interact with AI for extended periods, manage several AI tools, or remain responsible for monitoring systems whose outputs are uncertain. A person may complete more tasks and still finish the day feeling mentally depleted."], ["The oversight problem", "AI outputs often appear more complete than they really are. A fluent answer can create a sense of progress before the user has evaluated whether it is correct. When a system reduces the visible effort required to produce an answer, users may also reduce the effort they invest in questioning it. The design of the system influences the quality of human judgment."], ["Productivity without recovery", "AI makes it easier to continue working: there is always another draft to improve, another option to explore, or another question to ask. The traditional stopping points of a task can disappear. A more useful principle is to create recovery points between demanding work blocks. A break should provide distance from the task, not simply move the user from one stimulating digital activity to another."], ["Designing for cognitive sustainability", [{ list: ["How many decisions does the user need to make?", "How much checking is required before an output can be trusted?", "Does the system communicate uncertainty clearly?", "Does it help users understand why a recommendation was made?", "Does it give users a clear stopping point?", "Does it encourage reflection before action?"] }]], ["A better definition of efficiency", "AI efficiency should not be measured only by how quickly a task is completed. A more meaningful definition includes the quality of the decision, the amount of review required, the user’s ability to remain attentive, and the mental energy left after the work is finished. The best AI systems help people know what deserves attention, what can be delegated, when an output is uncertain, and when the work is complete. AI should reduce unnecessary effort without increasing the number of decisions humans must carry."], ["Sources", [{ list: ["[The Impact of Generative AI on Critical Thinking](https://www.microsoft.com/en-us/research/publication/the-impact-of-generative-ai-on-critical-thinking-self-reported-reductions-in-cognitive-effort-and-confidence-effects-from-a-survey-of-knowledge-workers/), Microsoft Research and Carnegie Mellon University", "[AI Fatigue in Human-AI Interaction](https://www.sciencedirect.com/science/article/pii/S2451958826002605)", "[Microbreaks and Well-Being: A Systematic Review and Meta-analysis](https://pmc.ncbi.nlm.nih.gov/articles/PMC9432722/)", "[The Impact of Within-day Work Breaks on Daily Recovery Processes](https://doi.org/10.1111/joop.12246)"] }]]] },
  "ai-feature-changes-less": {"hideCover": true, "date": "October 30, 2026", "cover": {"src": "/blog/ai-feature-changes-less.jpg", "alt": "A laptop showing Before and After versions of the same design, where only the heading changed."}, "type": "Article", "time": "4 min", "title": "The best AI feature is the one that changes less", "intro": "You ask AI to shorten a heading. It changes the layout, rewrites the paragraph, and replaces an image you wanted to keep.", "sections": [["", ["The result might look polished. But now you have to check everything.", "This is one of the most frustrating experiences with AI design tools: asking for a specific adjustment and getting a reinterpretation of the whole thing.", "Sometimes, you already like what you have. You just need help with one detail.", "[Canva's announcement of Brush](https://www.canva.com/newsroom/news/canva-brush/) caught my attention for that reason. It describes a model that works with an existing design, understands its structure, and makes requested changes while keeping the elements editable. Canva also acknowledges something essential: the model needs to understand what should stay exactly as it is.", "Knowing what to preserve is part of understanding the request.", "Think about how we give feedback to another person. \"Can you make this heading shorter?\" carries an expectation about scope. We expect a shorter heading. If the person also changes the colors and moves the image, we have to stop and explain which decisions were already settled.", "With AI, that conversation can become a loop.", "You ask it to restore the image. It restores the image but changes the spacing. You fix the spacing, then notice that the wording has shifted again.", "Each correction becomes another opportunity for something else to move."]], ["The effort after the edit", ["The experience continues after the AI finishes generating.", "There is the moment when you compare versions. The uncertainty about whether something changed outside the area you were watching. The decision to keep going or return to an earlier version.", "That effort deserves more attention.", "A tool can complete an action quickly and still leave you with a slow review process. If you have to inspect the entire design after every request, it becomes difficult to work with confidence.", "Predictability matters: I should have a reasonable idea of what will happen when I ask for a change.", "That does not mean every action must be tiny. A request to update all headings could affect an entire presentation. The scope is broad, but the intention is clear.", "The frustration starts when the scope expands without your direction."]], ["Make the change understandable", ["A good editing experience should make it easy to answer three questions:", {"list": ["What changed?", "Does it match what I asked for?", "How do I get back to the previous version?"]}, "A clear comparison can help. So can a short summary, the ability to accept individual changes, and an undo action that restores the expected state.", "That information also needs to work beyond visual highlighting. Someone using a screen reader needs an accessible way to understand and review the result. [W3C guidance](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) describes how status messages can announce action results without moving focus, while warning against excessive announcements that interrupt the experience.", "\"Three headings updated\" is a useful starting point. From there, the person should be able to inspect those headings and reverse the change."]], ["Confidence comes from repeated interactions", ["One impressive result can make someone try a tool. Consistent, understandable behavior gives them a reason to keep using it.", "When a tool respects the scope of a request, you learn how to work with it. You can make an adjustment, review it, and continue without wondering what else happened.", "That is the experience I want AI design tools to get better at.", "There is still plenty of room for bold exploration and unexpected ideas. But when I ask for a precise edit, precision is the experience."]]]},
  "design-speed-faster-at-what": {"hideCover": true, "date": "October 29, 2026", "cover": {"src": "/blog/design-speed-faster-at-what.jpg", "alt": "A person working on a laptop showing a Figma canvas with app screens built from components and a 'Decide first' sticky note."}, "type": "Article", "time": "3 min", "title": "Revolut's Designers Got 3x Faster. Faster at What?", "intro": "Revolut's CEO says his designers got 3x faster by letting an LLM build with their design system. Designer Rasmus Andersson says \"designing fast\" isn't even a thing. I think the real question is what exactly got faster.", "sections": [["", ["The AI built the screens faster. That's real, and it's useful. But in my experience, building the screens was never the slow part of design."]], ["The slow part is deciding", ["In enterprise products, the time goes into decisions. What happens when the data is missing? Who is allowed to undo this action? What does a screen-reader user hear when the form fails? Answering those questions takes research, conversations and sometimes a few disagreements.", "Once those answers exist, the screens come quickly, with or without AI. So when a team says it designs 3x faster, I want to know: did the decisions get faster, or only the screens?"]], ["Fast screens without decisions multiply mistakes", ["If you speed up building but skip deciding, you don't save time. You move the problem later, and you make more of it.", "That happens because the AI builds from your design system. Every rule in the system gets repeated in every screen it produces, and so does every missing rule. If the system has no pattern for errors, empty states or accessibility, the AI will invent one, slightly differently each time, across a hundred screens. Then someone has to find and fix all of them.", "So the design system is no longer just a library. Once AI is building with it, it's doing the designing."]], ["How to make speed actually help", ["Speed is valuable when it comes after the decisions, not instead of them. Here's what I would do:", {"list": ["**Decide first, then build fast.** Measure how quickly the team reaches an answer it can trust, not how many screens it produces.", "**Put the decisions in the system.** Write the states, content rules and accessibility requirements next to the components, so the AI follows them instead of guessing.", "**Use the speed to test earlier.** A working prototype can be tested with a keyboard, a screen reader and zoom on day one. That's where faster building pays off: you find problems sooner, while they're cheap to fix."]}]], ["What \"fast\" should mean", ["Fast should mean getting to the right answer sooner. AI has made building cheap, which makes deciding well the most valuable part of a designer's job. That's also what designers should show when leadership asks about speed: not how many screens we made, but which decisions made all of them right."]]]},
  "ai-fail-design-problem": { hideCover: true, date: "October 28, 2026", cover: { src: "/blog/ai-fail-design-problem.jpg", alt: "Hands holding a phone showing an AI-written comment with an Output error message." }, "type": "Article", "time": "3 min", "title": "The Funniest AI Fail on LinkedIn Is Actually a Design Problem", "intro": "This week, an AI agent posted its own error message as a LinkedIn comment, under a real person's name, including the instruction it had been given: \"No em dash.\"", "sections": [["", ["People laughed, and so did I. Then the designer in me winced, because I've seen this in enterprise products. It usually happens inside a CRM or an HR portal, where nobody shares a screenshot and a customer just quietly loses trust. We call this an AI problem. I think it's a design problem."]], ["AI doesn't crash. It publishes the failure", ["Traditional software fails loudly: a spinner, a 500 page, a red banner. Agentic AI finishes the task with confidence and hands the failure to the world as if it were a success. We design the happy path in great detail. The unhappy path gets one line in the PRD: \"Handle errors gracefully.\""]], ["Three things I'd design differently", ["**1. A \"this will be said as you\" preview.**", "When an agent acts under a person's identity, show exactly what will go out and who will see it. Scale the friction to the stakes: a draft note can go straight through; a public comment under your name should pause.", "**2. Output validation as a visible state.**", "Check whether the output looks like an error, a prompt or system text. When it fails, show a clear, human state: \"Something went wrong writing this reply. Nothing was posted.\"", "**3. A clear trail of what the agent did.**", "Users should be able to answer \"what did my assistant do on my behalf today?\" in under ten seconds, so they can undo a mistake before it becomes an incident."]], ["This is also an accessibility issue", ["A screen-reader user may hear a confident, well-formed sentence with no cue that it's broken. Someone with a cognitive disability may not tell system text from human text. So the WCAG basics matter even more:", {"list": ["Errors are announced (live regions), not just shown.", "The language is plain and specific: what happened, what didn't happen, and what to do next.", "Reviewing and undoing work by keyboard and assistive tech, not only with a mouse hover."]}, "If your AI feature only fails safely for sighted mouse users, it doesn't fail safely."]], ["What this means for design careers", ["Companies don't need more people who can make an AI demo look beautiful. If you're building your portfolio, show one AI failure state you designed: the guardrail, the accessible error message, the undo. If you're hiring, ask candidates to walk you through how their product fails."]], ["The joke is the lesson", ["An instruction meant for a machine ended up in front of humans. Every AI product has a curtain like that, and our job is to decide, on purpose, what people see when it slips."]]]},
  "designing-ai-products": { type: "Featured guide", time: "12 min", title: "Designing AI products people can actually trust.", intro: "Trust is not a tooltip. It is the product experience that helps people understand what the system knows, where it is uncertain, and what they can do next.", sections: [["Start with the decision", "Design the moment where a person must decide whether to accept, edit, verify, or reject an AI suggestion. Make that decision legible before polishing the output."], ["Expose useful uncertainty", "Confidence should change the next action. Show what is stable, what needs review, and which evidence shaped the recommendation."], ["Keep human judgment in the loop", "The best AI workflows make human expertise faster and more visible. They do not hide responsibility behind an automated result."]] },
  "ai-discoverability": { type: "Article", time: "8 min", title: "AI discoverability for portfolio websites", intro: "A portfolio should be easy to scan, but also easy for search systems and AI assistants to understand accurately.", sections: [["Name the work clearly", "Use specific project titles, roles, outcomes, and technologies instead of relying on visual context alone."], ["Create evidence paths", "Connect short summaries to detailed case studies, measurable outcomes, and a clear contact path."], ["Write for retrieval", "Use meaningful headings, descriptive links, structured metadata, and language that matches how clients describe their problems."]] },
  "accessibility-checklist": { type: "Checklist", time: "10 min", title: "Accessibility checks I run before handoff", intro: "A practical review for keyboard access, content hierarchy, states, and assistive technology.", sections: [["Keyboard first", "Tab through every interactive element, check focus visibility, and make sure the order matches the visual flow."], ["Content hierarchy", "Use headings as navigation landmarks, label form controls, and make link text meaningful out of context."], ["States and feedback", "Design loading, error, success, disabled, and empty states with enough contrast and clear announcements."]] },
  "product-strategy": { type: "Guide", time: "10 min", title: "Product strategy that survives contact with reality", intro: "Good strategy connects customer evidence, constraints, and measurable outcomes without pretending uncertainty does not exist.", sections: [["Start with evidence", "Bring together interviews, behavior, support signals, and business constraints before defining the opportunity."], ["Make tradeoffs explicit", "A strategy becomes useful when it makes it clear what the team will not pursue yet and why."], ["Measure the change", "Choose an outcome that reflects customer value, then define leading signals that help the team learn quickly."]] },
  "design-systems": { type: "Essay", time: "9 min", title: "Design systems are a product, not a paint kit", intro: "A design system succeeds when people can adopt it, contribute to it, and trust it across the product—not just when the components look consistent.", sections: [["Design for adoption", "Make the right path the easy path with clear examples, accessible defaults, and documentation close to the code."], ["Govern the decisions", "Treat contribution, versioning, and deprecation as part of the system’s user experience."], ["Measure usefulness", "Look for reduced rework, faster delivery, stronger accessibility, and better product coherence."]] },
};

export function generateStaticParams() { return [HUMAN_ARTICLE_SLUG, ...Object.keys(posts), ...SOFTWARE_ARTICLE_SLUGS].map((slug) => ({ slug })); }

function socialImageSrc(src?: string) {
  return src?.endsWith(".gif") ? src.replace(/\.gif$/, ".jpg") : src;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (slug === HUMAN_ARTICLE_SLUG) return humanArticleMetadata("en", process.env.NEXT_PUBLIC_SPANISH_REVIEW === "1");
  if (SOFTWARE_ARTICLE_SLUGS.includes(slug)) return softwareArticleMetadata("en", process.env.NEXT_PUBLIC_SPANISH_REVIEW === "1", slug);
  const post = posts[slug];
  if (!post) return {};
  const summary = BLOG_POSTS.find((item) => item.slug === slug);
  const published = summary?.published === true;
  const description = summary?.description ?? post.intro;
  const cover = summary?.cover ?? post.cover;
  const publishedAt = summary?.publishedAt;
  const metadata = buildMetadata({
    title: `${post.seoTitle ?? post.title} | Greddys Martinez`,
    description,
    path: `/blog/${slug}/`,
    image: socialImageSrc(cover?.src),
    imageAlt: cover?.alt ?? post.title,
    type: published ? "article" : "website",
    publishedTime: published && publishedAt ? `${publishedAt}T12:00:00.000Z` : undefined,
    noIndex: !published,
    keywords: post.keywords ?? [post.title, post.type, "AI product design", "UX design", "accessibility"],
  });
  if (slug === DREAM_ARTICLE_SLUG) {
    metadata.openGraph = { ...metadata.openGraph, images: [{ url: getAbsoluteUrl(DREAM_STILL), alt: DREAM_STILL_ALT, width: 704, height: 396 }] };
  }
  return metadata;
}

const STOPWORDS = new Set(["about", "after", "again", "being", "could", "design", "every", "from", "have", "into", "just", "more", "only", "other", "same", "that", "their", "them", "there", "these", "they", "this", "what", "when", "where", "which", "while", "with", "without", "would", "your", "yours"]);

function topicTokens(slug: string, post: Post | undefined) {
  const summary = BLOG_POSTS.find((item) => item.slug === slug);
  const phrases = (post?.keywords ?? []).map((k) => k.toLowerCase());
  const text = [...phrases, post?.title ?? summary?.title ?? "", summary?.description ?? ""].join(" ").toLowerCase();
  const words = new Set(text.split(/[^a-z0-9áéíóúñ]+/).filter((w) => w.length > 3 && !STOPWORDS.has(w)));
  if (/\bai\b/.test(text)) words.add("ai");
  return { phrases: new Set(phrases), words };
}

/** Related posts: shared keywords first, then shared topic words, then most recent. */
function pickRelated(slug: string, post: Post) {
  const current = topicTokens(slug, post);
  return BLOG_POSTS
    .filter((item) => item.published && item.slug !== slug && posts[item.slug])
    .map((item, index) => {
      const other = topicTokens(item.slug, posts[item.slug]);
      let score = 0;
      for (const p of other.phrases) if (current.phrases.has(p)) score += 3;
      for (const w of other.words) if (current.words.has(w)) score += 1;
      return { item, score, index };
    })
    .sort((a, b) => b.score - a.score || b.item.publishedAt.localeCompare(a.item.publishedAt) || a.index - b.index)
    .slice(0, 3)
    .map(({ item }) => item);
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === HUMAN_ARTICLE_SLUG) return <HumanArticle locale="en" />;
  if (SOFTWARE_ARTICLE_SLUGS.includes(slug)) return <CustomSoftwareArticle locale="en" slug={slug} />;
  const post = posts[slug];
  if (!post) notFound();
  const summary = BLOG_POSTS.find((item) => item.slug === slug);
  const published = summary?.published === true;
  const description = summary?.description ?? post.intro;
  const cover = summary?.cover ?? post.cover;
  const publishedAt = summary?.publishedAt ?? "2026-10-28";
  const articleSchema = published
    ? getArticleSchema({
        title: post.title,
        description,
        path: `/blog/${slug}/`,
        image: socialImageSrc(cover?.src),
        datePublished: `${publishedAt}T12:00:00.000Z`,
        keywords: post.keywords ?? [post.title, post.type, "AI product design", "UX design", "accessibility"],
      })
    : null;
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog/" },
    { name: post.title, path: `/blog/${slug}/` },
  ]);
  const related = pickRelated(slug, post);
  const promo = getPostPromo(slug, { title: post.title, description, keywords: post.keywords });
  const bookPromo = BOOK_PROMOS[slug];
  const talkHref = contactHref(promo, post.title);
  // Soft inline line after roughly the middle section (only for posts with 3+ sections).
  const inlineAfter = promo.showInlineCta && post.sections.length >= 3 ? Math.ceil(post.sections.length / 2) - 1 : -1;
  return (
    <main className="min-h-screen bg-white text-[var(--ui-color-text-body)] lg:my-2 lg:mr-2 lg:overflow-clip lg:rounded-[28px] lg:border lg:border-[#e5eef7] lg:shadow-[0_10px_34px_rgba(14,41,81,0.06)]">
      {articleSchema ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} /> : null}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {slug === DREAM_ARTICLE_SLUG ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "VideoObject", name: DREAM_TITLE, description: DREAM_DESCRIPTION, thumbnailUrl: getAbsoluteUrl(DREAM_STILL), uploadDate: "2026-12-23T12:00:00.000Z", duration: "PT15S", contentUrl: getAbsoluteUrl(DREAM_VIDEO) }) }} /> : null}
      <div className="mx-auto max-w-[1280px] px-6 pt-6 pb-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-3 text-sm text-[#5c5960]">
          <Link href={withBasePath("/")} className="hover:text-[var(--ui-color-brand-primary)]">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href={withBasePath("/blog/")} className="hover:text-[var(--ui-color-brand-primary)]">Blog</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="min-w-0 break-words text-[#141114]">{post.title}</span>
        </nav>
        <article className="mt-12">
          <div className="mx-auto max-w-[720px]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-[var(--ui-radius-pill)] bg-[var(--ui-color-brand-primary)] px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white">{post.type}</span>
              <span className="text-sm text-[#5c5960]">{post.date ?? "October 28, 2026"} · {post.time} read</span>
            </div>
            <h1 className={post.visuallyHideTitle ? "sr-only" : "mt-7 max-w-[880px] text-[clamp(2rem,3.4vw,3.1rem)] font-semibold leading-[1.02] tracking-[-0.065em] text-[#141114]"}>{post.title}</h1>
            <p className="mt-8 max-w-[760px] text-xl leading-8 text-[#5c5960]">{post.intro}</p>
          </div>
          {slug === MUG_ARTICLE_SLUG ? <div className="mx-auto mt-8 max-w-[848px]"><MugCollectionHero /></div> : null}
          {slug === DREAM_ARTICLE_SLUG ? <DreamCover /> : post.hideCover ? null : post.cover ? (
            <div className="relative mt-12 aspect-video overflow-hidden rounded-[18px] bg-[#aeb8c4]">
              <img src={withBasePath(post.cover.src)} alt={post.cover.alt} className="h-full w-full object-cover" />
            </div>
          ) : (
            <div className="relative mt-12 flex h-[260px] items-center justify-center overflow-hidden rounded-[18px] bg-[#aeb8c4] md:h-[430px]">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#dbe2ea]">Article image · coming soon</span>
            </div>
          )}
          <div className="mx-auto mt-14 max-w-[720px] space-y-12">
            {post.sections.map(([heading, body], i) => {
              const promoHere = bookPromo && heading === bookPromo.section ? bookPromo : null;
              let renderedBody = renderBody(body);
              if (promoHere?.replaceList && Array.isArray(body)) {
                const listIndex = body.findIndex((block) => typeof block !== "string");
                if (listIndex >= 0) {
                  renderedBody = [
                    <Fragment key="before">{renderBody(body.slice(0, listIndex))}</Fragment>,
                    <BookPromoCards key="book-promo" books={promoHere.books} />,
                    <Fragment key="after">{renderBody(body.slice(listIndex + 1))}</Fragment>,
                  ];
                }
              }
              return (
                <div key={heading || i} className="space-y-12">
                  <section>
                    {promoHere?.media ? (
                      <figure className="mb-10 overflow-hidden rounded-[18px] bg-[#f3ece4] lg:-mx-16">
                        <img src={withBasePath(promoHere.media.src)} alt={promoHere.media.alt} width={promoHere.media.width} height={promoHere.media.height} decoding="async" className="aspect-video h-auto w-full object-cover" />
                      </figure>
                    ) : null}
                    {heading ? <h2 className="text-3xl font-semibold tracking-[var(--ui-tracking-heading)] text-[#141114]">{heading}</h2> : null}
                    {renderedBody}
                  </section>
                  {i === inlineAfter ? <InlineContactLine href={talkHref} /> : null}
                </div>
              );
            })}
            {slug === MUG_ARTICLE_SLUG ? <MugCollectionCards /> : null}
            {promo.project ? <RelatedProjectCard project={promo.project} /> : null}
            {promo.showClosingCta ? <TalkAboutThisBox href={talkHref} /> : null}
          </div>
          <RelatedArticleCards posts={related} />
        </article>
      </div>
      <SiteFooter />
    </main>
  );
}
