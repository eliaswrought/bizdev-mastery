export interface Resource {
  title: string;
  author?: string;
  description: string;
  url?: string;
  type: "book" | "podcast" | "tool" | "framework" | "newsletter";
}

export const resources: Resource[] = [
  // Books
  { type: "book", title: "New Sales. Simplified.", author: "Mike Weinberg", description: "The essential guide to prospecting and new business development. Covers the entire BD playbook from mindset to execution." },
  { type: "book", title: "SPIN Selling", author: "Neil Rackham", description: "The research-backed framework for complex sales. Situation, Problem, Implication, Need-Payoff questions." },
  { type: "book", title: "The Challenger Sale", author: "Matthew Dixon & Brent Adamson", description: "Why teaching, tailoring, and taking control of the sale wins over relationship selling." },
  { type: "book", title: "Never Split the Difference", author: "Chris Voss", description: "FBI negotiation tactics applied to business. Master tactical empathy, mirroring, and calibrated questions." },
  { type: "book", title: "Fanatical Prospecting", author: "Jeb Blount", description: "The ultimate guide to opening sales conversations. Covers phone, email, social, and text prospecting." },
  { type: "book", title: "Gap Selling", author: "Keenan", description: "Stop selling products and start selling the gap between where your prospect is and where they want to be." },
  { type: "book", title: "Influence", author: "Robert Cialdini", description: "The psychology of persuasion. Six principles every BD pro must understand: reciprocity, commitment, social proof, authority, liking, scarcity." },
  { type: "book", title: "Getting to Yes", author: "Roger Fisher & William Ury", description: "The classic on principled negotiation. Separate people from problems, focus on interests not positions." },
  { type: "book", title: "Predictable Revenue", author: "Aaron Ross & Marylou Tyler", description: "How Salesforce.com built their outbound machine. The blueprint for scalable BD operations." },
  { type: "book", title: "Strategic Selling", author: "Miller & Heiman", description: "Navigate complex enterprise deals with multiple stakeholders. The gold standard for strategic account management." },

  // Podcasts
  { type: "podcast", title: "30 Minutes to President's Club", author: "Nick Cegelski & Armand Farrokh", description: "Tactical, no-BS sales advice in 30-minute episodes. Consistently the #1 sales podcast.", url: "https://www.30mpc.com" },
  { type: "podcast", title: "The Sales Hacker Podcast", author: "Sam Jacobs", description: "Deep dives with sales leaders from top companies. Great for strategic thinking and industry trends.", url: "https://www.saleshacker.com/podcast" },
  { type: "podcast", title: "Revenue Builders", author: "John McMahon & John Kaplan", description: "Enterprise sales mastery from two legends. Essential for anyone doing complex B2B deals.", url: "https://www.forcemanagement.com/revenue-builders-podcast" },
  { type: "podcast", title: "Sell or Die", author: "Jeffrey Gitomer & Jennifer Gluckow", description: "Sales motivation and mindset combined with practical strategies.", url: "https://podcasts.apple.com/us/podcast/sell-or-die/id1040366648" },
  { type: "podcast", title: "The Partnership Economy", author: "impact.com", description: "Deep dives into partnership strategy, co-selling, and alliance management.", url: "https://impact.com/podcasts" },

  // Tools
  { type: "tool", title: "LinkedIn Sales Navigator", description: "The gold standard for finding and engaging decision makers. Essential for any BD professional.", url: "https://business.linkedin.com/sales-solutions" },
  { type: "tool", title: "Apollo.io", description: "All-in-one prospecting platform: find emails, build lists, run sequences. Best bang for your buck.", url: "https://apollo.io" },
  { type: "tool", title: "Clay", description: "AI-powered data enrichment and personalized outreach at scale. The future of prospecting.", url: "https://clay.com" },
  { type: "tool", title: "Gong", description: "Revenue intelligence platform. Records calls, analyzes conversations, and coaches you to sell better.", url: "https://gong.io" },
  { type: "tool", title: "Lavender", description: "AI email coach that scores and improves your cold emails in real-time.", url: "https://lavender.ai" },
  { type: "tool", title: "Notion / Obsidian", description: "Personal knowledge management for organizing playbooks, battle cards, and account plans.", url: "https://notion.so" },

  // Frameworks
  { type: "framework", title: "MEDDIC", description: "Metrics, Economic Buyer, Decision Criteria, Decision Process, Identify Pain, Champion. The enterprise qualification standard." },
  { type: "framework", title: "BANT", description: "Budget, Authority, Need, Timeline. Simple, effective qualification for transactional sales." },
  { type: "framework", title: "SPIN Selling", description: "Situation, Problem, Implication, Need-Payoff. Research-backed discovery questioning framework." },
  { type: "framework", title: "Challenger Sale", description: "Teach, Tailor, Take Control. Win by bringing insights, not just building relationships." },
  { type: "framework", title: "Command of the Message", description: "Connect your solution to customer problems using positive business outcomes and required capabilities." },
  { type: "framework", title: "NEAT Selling", description: "Need, Economic Impact, Access to Authority, Timeline. Modern evolution of BANT for consultative sales." },

  // Newsletters
  { type: "newsletter", title: "The SaaS Playbook", author: "Various", description: "Weekly insights on SaaS growth, sales strategies, and BD tactics.", url: "https://www.saastr.com/newsletter" },
  { type: "newsletter", title: "Sales Hacker Newsletter", author: "Pavilion", description: "Curated sales and BD content from practitioners, not theorists.", url: "https://www.saleshacker.com" },
  { type: "newsletter", title: "Kyle Coleman's Newsletter", author: "Kyle Coleman", description: "Outbound strategy and personal branding from a top sales leader.", url: "https://www.linkedin.com/in/kyletcoleman" },
];
