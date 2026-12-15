import type { Insight } from "./insights";

export const ideaGuides: readonly Insight[] = [
  {
    slug: "business-ideas-to-test-on-a-small-budget",
    title: "3 business ideas to test on a small budget",
    description: "Michael Scott Cohen picks three ideas from Would You Build It? and explains who to call first, what to offer and when to walk away.",
    series: "would-you-build-it",
    eyebrow: "Would You Build It? · First customers",
    published: "2026-12-14",
    readTime: "3 min read",
    lede: "If I had $100 to test a business this weekend, I’d try to get home Sunday with the $100 still in my pocket. Here are the three calls I’d make first.",
    download: {
      href: "/downloads/guides/first-customer-test.txt",
      label: "Download the first customer worksheet",
      id: "first-customer-test",
      intro: "Pick the person you can reach today. Write down what they’d have to agree to before you spend anything."
    },
    sections: [
      {
        heading: "Which one would you try?",
        paragraphs: [
          "In Would You Build It? I share one business idea a day for 365 days. These three have something in common. The first customer already has the problem and can show it to you. I’d pick the person I can get on the phone today.",
          "These are proposed tests. The prices and targets below are examples. The math assumes the buyer says yes."
        ],
        table: {
          caption: "What would earn the next dollar of my budget?",
          headers: ["Idea", "First buyer", "What I’d ask for"],
          rows: [
            ["Contractor returns", "A contractor who just finished a job", "One authorized batch and an agreed fee"],
            ["Friday cookie boxes", "An office manager ordering for a team", "One order that covers the bakery’s minimum"],
            ["Local property photos", "A landlord who lives out of town", "A paid request for one specific photo"]
          ]
        }
      },
      {
        heading: "Day 71 · Return leftover construction materials",
        anchor: "contractor-returns",
        paragraphs: [
          "A contractor wraps up a job on Thursday. On Friday the crew is already somewhere else. Who’s going back to the store with the extra material?",
          "I’d ask, “What’s left from your last job? If you’ve still got the receipts, would you pay me 20% of what the store actually refunds to handle one return?”",
          "I’d start with a list and check the store’s rules before I drive anywhere. A $5,000 pile of supplies and a $5,000 refund are two very different things. If the store will only deal with the original buyer, I’d stop there."
        ],
        links: [
          { href: "/insights/contractor-returns-business", label: "Work out what one pickup would earn" },
          { href: "https://www.instagram.com/reel/Dgvt5FTBT43/", label: "Watch the original Day 71 Reel" }
        ]
      },
      {
        heading: "Day 8 · Sell one Friday batch of cookies",
        anchor: "cookies",
        paragraphs: [
          "One warm chocolate chip cookie. Four dips. I’d call a bakery first and ask what it would cost to make and pack ten boxes for pickup at 3 p.m. Friday. Then I’d call the person who actually orders treats for an office nearby.",
          "“What did you buy for the team last Friday? If I can get you ten boxes of warm cookies with four dips for $150 this Friday, do you want the order?”",
          "Say the bakery quotes $110 for all ten. That leaves $40 for delivery, payment fees and my time. If it takes two hours to get those boxes to the office, I’m already down to $20 an hour before the other expenses. I’d look for a second office in the same building before adding another flavor."
        ],
        links: [{ href: "https://www.instagram.com/reel/Dd6Qo66M6Et/", label: "Watch the original Day 8 Reel" }]
      },
      {
        heading: "Day 58 · Take the photo that saves a trip",
        anchor: "property-photos",
        paragraphs: [
          "A landlord lives two hours from a rental. Somebody tells them the fence was fixed. Are they getting in the car to check?",
          "“What’s the last thing you drove over to see? If I could send you a wide shot and a close-up of that repair by 4 p.m., would you pay $35?”",
          "I’d agree on the exact pictures and confirm permission and access before the trip. I’d leave people, private rooms and identifying details out. If the repair person already sends those photos for free, I’d ask what still makes the landlord get in the car."
        ],
        links: [{ href: "https://www.instagram.com/reel/Df7yVANEZ6L/", label: "Watch the original Day 58 Reel" }]
      },
      {
        heading: "What I’d want to know by Sunday",
        paragraphs: [
          "Write down the buyer’s exact objection. “I need the cookies here at noon” is a timing problem. “We never order food for the office” means I called the wrong person.",
          "I’d make the same offer to five similar buyers. If one agrees to a price and a date, I’d try to deliver that one order and count every minute. If all five pass for the same reason, I’d change one thing before making five more calls. I’d keep the rest of the $100."
        ],
        links: [
          { href: "/tools/first-ten-customers", label: "Plan your first ten calls" },
          { href: "/ideas", label: "Browse the business idea library" }
        ]
      }
    ],
    related: ["how-to-find-your-first-ten-customers", "contractor-returns-business"]
  },
  {
    slug: "contractor-returns-business",
    title: "Would you start a contractor returns business?",
    description: "Michael Scott Cohen breaks down Day 71 of Would You Build It? with a first call, a pickup calculator and a one-job test for returning leftover building materials.",
    series: "would-you-build-it",
    eyebrow: "Would You Build It? · Day 71",
    published: "2026-12-14",
    readTime: "3 min read",
    lede: "A contractor has $5,000 in leftover materials. At a 20% fee, you could make $1,000. There’s one question I’d ask before I borrow a truck. How much of that pile can actually go back?",
    sections: [
      {
        heading: "The first customer I’d call",
        paragraphs: [
          "I’d start with a contractor who just wrapped up a renovation and already has a crew on the next job. The business is simple. You match leftover materials to receipts, arrange an authorized return and charge a share of what the contractor gets back.",
          "“Can we look at what’s left from the last job? You keep the refund. If the store will let me handle the return for you, would you pay me 20% of the money that lands back in your account?”",
          "I’d ask about the last return they did themselves. How long did it take? Who went? What else could that person have done with the morning? If the crew passes the store every day, I may have picked the wrong customer."
        ],
        links: [{ href: "https://www.instagram.com/reel/Dgvt5FTBT43/", label: "Watch my original contractor returns Reel" }]
      },
      {
        heading: "What would one trip pay?",
        anchor: "pickup-calculator",
        paragraphs: [
          "Here’s a hypothetical job. Say the receipts add up to $5,000. Only $2,000 qualifies and the supplier deducts $200. The contractor gets a $1,800 refund. At 20%, my fee is $360 and the contractor keeps $1,440.",
          "Now take out $60 for the trip. If I spent six hours matching receipts, loading, waiting and driving, that leaves $50 per hour before overhead and taxes. Count the time spent on the material the store turned down, too."
        ]
      },
      {
        heading: "Would you make the trip for a $200 refund?",
        anchor: "small-refund",
        paragraphs: [
          "A good objection came up in the comments on Day 71. What if there’s only a couple hundred dollars left on a job? And if the contractor can use those supplies next week, why return them at all?",
          "Say the supplier refunds $200. My 20% fee is $40. If the trip costs $60, I’ve lost $20 before I pay myself. Even a $300 refund only covers the trip.",
          "I’d ask two questions before I say yes. What’s left after you set aside everything you can use on the next job? Can this pickup go on a route I’m already driving? If the answers are one unopened box and a dedicated trip across town, I’d pass."
        ],
        links: [{ href: "#pickup-calculator", label: "Compare the $200 and $5,000 refunds" }]
      },
      {
        heading: "Three things I’d settle before pickup",
        paragraphs: ["I’d start with one supplier and one job. I’d want three answers in writing."],
        bullets: [
          "Who owns the materials and the refund? Get the owner’s permission and confirm the supplier accepts a third-party return. Leave the refund with the original buyer.",
          "Which items qualify? Check condition, purchase dates, special orders, fees and the refund method with the supplier. Agree up front how to handle store credit or a rejected item.",
          "What triggers the fee? For this test I’d invoice only after the cash refund posts. I’d give the customer an itemized record of what went back and what stayed behind."
        ]
      },
      {
        heading: "When I’d take a second job",
        paragraphs: [
          "Suppose I want $40 an hour for six hours and the trip costs $60. I need a $300 fee. At 20%, that means at least $1,500 in actual refunds. Below that, I’d pass or see whether another pickup fits on the same route.",
          "The call I care about comes at the end. “When does your next job wrap up?” If they want me there, I’d put the date on the calendar. That’s when I’d start thinking about a route."
        ],
        links: [
          { href: "/tools/start-with-500", label: "Price your first job" },
          { href: "/ideas", label: "Find another idea to test" }
        ]
      }
    ],
    related: ["business-ideas-to-test-on-a-small-budget", "how-to-find-your-first-ten-customers"]
  }
];
