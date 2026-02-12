export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  content: string;
  keyTakeaways: string[];
  quiz: QuizQuestion[];
}

export interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  lessons: Lesson[];
}

export const modules: Module[] = [
  {
    id: "prospecting",
    title: "Prospecting & Lead Generation",
    description: "Master the art of finding and qualifying potential customers",
    icon: "🎯",
    color: "from-purple-600 to-indigo-600",
    lessons: [
      {
        id: "prospecting-1",
        title: "The Prospecting Mindset",
        duration: "8 min",
        content: `# The Prospecting Mindset

Prospecting is the lifeblood of business development. Without a consistent pipeline of new opportunities, even the best closers will struggle.

## The 3 Laws of Prospecting

**1. The Law of Replacement** — Always be adding new prospects to replace those that close, go cold, or disqualify. Your pipeline should never shrink.

**2. The Law of Familiarity** — People buy from people they know, like, and trust. Your job is to become familiar before you pitch.

**3. The Law of Consistency** — Prospecting daily beats binge prospecting. 30 minutes every day > 4 hours once a week.

## Building Your Ideal Customer Profile (ICP)

Before you prospect, you need to know WHO you're looking for:

- **Industry** — Which verticals do you serve best?
- **Company Size** — Revenue range, employee count
- **Role/Title** — Who is the decision maker?
- **Pain Points** — What problems do they have that you solve?
- **Trigger Events** — Funding rounds, new hires, expansion, regulation changes

### Example ICP
> *"VP of Sales at B2B SaaS companies with 50-200 employees who recently raised Series A/B funding and are scaling their outbound team."*

## Prospecting Channels (ranked by effectiveness)

1. **Warm Referrals** — 5x higher close rate
2. **LinkedIn Outreach** — Professional context, easy research
3. **Cold Email** — Scalable, measurable
4. **Cold Calling** — Immediate feedback, high conversion per touch
5. **Events & Conferences** — High-quality face time
6. **Inbound/Content** — Attracts already-interested prospects`,
        keyTakeaways: [
          "Prospect daily — consistency beats intensity",
          "Define your ICP before reaching out to anyone",
          "Warm referrals have 5x the close rate of cold outreach",
          "Use trigger events to time your outreach perfectly",
        ],
        quiz: [
          {
            question: "What is the Law of Replacement in prospecting?",
            options: [
              "Replace your sales team regularly",
              "Always add new prospects to replace those that close or go cold",
              "Replace cold calling with email",
              "Replace manual work with automation",
            ],
            correctIndex: 1,
            explanation: "The Law of Replacement means you should always be adding new prospects to your pipeline to replace those that convert, disqualify, or go cold.",
          },
          {
            question: "Which prospecting channel typically has the highest close rate?",
            options: ["Cold email", "Cold calling", "Warm referrals", "LinkedIn outreach"],
            correctIndex: 2,
            explanation: "Warm referrals have approximately 5x higher close rates because trust is already established through the mutual connection.",
          },
        ],
      },
      {
        id: "prospecting-2",
        title: "Building Prospect Lists",
        duration: "10 min",
        content: `# Building Prospect Lists That Convert

A great prospect list is the foundation of effective outreach. Garbage in, garbage out.

## Tools for List Building

| Tool | Best For | Price Range |
|------|----------|-------------|
| LinkedIn Sales Navigator | Finding decision makers | $80-150/mo |
| Apollo.io | Email finding + sequences | $39-79/mo |
| ZoomInfo | Enterprise data | $$$$ |
| Clay | Enrichment + workflows | $149+/mo |
| Hunter.io | Email verification | Free-$49/mo |

## The List Building Process

### Step 1: Start with Your ICP
Use the ICP you defined to set your search filters.

### Step 2: Layer Your Filters
Don't just search by title. Combine:
- Title + Industry + Company Size
- Recent job changes (< 90 days)
- Technology they use
- Growth signals (hiring, funding)

### Step 3: Enrich Your Data
For each prospect, gather:
- Full name and correct title
- Verified email address
- Phone number (if cold calling)
- Recent LinkedIn activity or posts
- Company news or trigger events
- Mutual connections

### Step 4: Segment Your List
Group prospects by:
- **Priority** (A/B/C based on fit)
- **Persona** (different messaging for different roles)
- **Trigger** (what signal brought them to your list)

## Quality Benchmarks
- Email bounce rate should be < 3%
- At least 80% of contacts should match your ICP
- Aim for 50-100 new prospects per week minimum`,
        keyTakeaways: [
          "Use multiple data sources, not just one tool",
          "Layer filters to find highly targeted prospects",
          "Enrich every record with personal and company context",
          "Segment lists by priority and persona for better messaging",
        ],
        quiz: [
          {
            question: "What should your email bounce rate be below?",
            options: ["10%", "5%", "3%", "1%"],
            correctIndex: 2,
            explanation: "A healthy prospect list should have an email bounce rate below 3%. Higher bounce rates damage your sender reputation.",
          },
          {
            question: "Why should you segment your prospect list?",
            options: [
              "To make the list shorter",
              "For better, more targeted messaging",
              "To impress your manager",
              "It's not necessary",
            ],
            correctIndex: 1,
            explanation: "Segmenting by priority, persona, and trigger event allows you to craft more relevant, personalized messaging that resonates with each group.",
          },
        ],
      },
    ],
  },
  {
    id: "cold-outreach",
    title: "Cold Outreach Mastery",
    description: "Email, phone, and LinkedIn strategies that get responses",
    icon: "📧",
    color: "from-blue-600 to-cyan-600",
    lessons: [
      {
        id: "outreach-1",
        title: "Cold Email That Gets Replies",
        duration: "12 min",
        content: `# Cold Email That Gets Replies

The average cold email gets a 1-3% reply rate. Elite BD pros get 15-25%. Here's how.

## The Anatomy of a Great Cold Email

### Subject Line (50% of the battle)
- Keep it under 6 words
- Make it look like an internal email
- Personalize when possible
- Never use ALL CAPS or exclamation marks

**Winners:**
- "Quick question about [company]"
- "[Mutual connection] suggested I reach out"
- "Idea for [specific initiative]"

### Opening Line (kill the "I" opener)
❌ "I'm reaching out because..."
❌ "My name is... and I work at..."
✅ "Noticed you just hired 3 new AEs — congrats on the growth."
✅ "Your recent post on [topic] resonated — especially the part about..."

### Body (the value prop)
- One pain point, one solution
- Social proof in one line
- Keep it under 100 words total

### CTA (low friction)
❌ "Are you free for a 30-minute call next week?"
✅ "Worth a quick chat?"
✅ "Open to learning more?"
✅ "Make sense to connect?"

## The Follow-Up Sequence

| Email | Timing | Purpose |
|-------|--------|---------|
| Email 1 | Day 1 | Initial outreach |
| Email 2 | Day 3 | New angle/value add |
| Email 3 | Day 7 | Social proof/case study |
| Email 4 | Day 14 | Breakup email |

## The Breakup Email
This is your highest-converting email. Example:

> *"Hey [Name], I've reached out a few times without hearing back. I'll assume the timing isn't right and won't bother you again. If [pain point] becomes a priority, my door's always open. — [Your name]"*

The breakup email works because it removes pressure and triggers loss aversion.`,
        keyTakeaways: [
          "Subject lines are 50% of the battle — keep them short and natural",
          "Never start with 'I' — lead with the prospect's world",
          "Low-friction CTAs dramatically increase reply rates",
          "The breakup email is often the highest-converting in a sequence",
        ],
        quiz: [
          {
            question: "What's the ideal total word count for a cold email body?",
            options: ["Under 50 words", "Under 100 words", "Under 200 words", "Under 300 words"],
            correctIndex: 1,
            explanation: "Keep cold emails under 100 words total. Busy executives won't read walls of text from someone they don't know.",
          },
          {
            question: "Why does the breakup email often get the highest response rate?",
            options: [
              "It's the longest email",
              "It removes pressure and triggers loss aversion",
              "It includes more features",
              "It has a better subject line",
            ],
            correctIndex: 1,
            explanation: "The breakup email removes sales pressure and triggers loss aversion — the psychological principle that people fear losing access to something more than they desire gaining it.",
          },
        ],
      },
      {
        id: "outreach-2",
        title: "Cold Calling Frameworks",
        duration: "10 min",
        content: `# Cold Calling Frameworks

Cold calling isn't dead — it's just done poorly by most people. When done right, it's the fastest path to a meeting.

## The First 10 Seconds

You have 10 seconds before they decide to hang up. Use a **pattern interrupt**:

❌ "Hi, this is John from Acme Corp, how are you today?"
✅ "Hey Sarah, this is John with Acme — I know I'm calling out of the blue, mind if I tell you why in 30 seconds?"

This works because:
1. You acknowledge the interruption (builds trust)
2. You ask permission (gives them control)
3. You set a time limit (reduces perceived risk)

## The 30-Second Pitch Framework

**Problem → Impact → Solution → Ask**

> "We work with VPs of Sales at SaaS companies who are struggling to [PROBLEM]. Usually this means [IMPACT — lost revenue, wasted time, etc]. We help them [SOLUTION] — for example, we helped [SIMILAR COMPANY] achieve [RESULT]. Would it make sense to set up 15 minutes to see if we can do the same for you?"

## Handling Objections

### "Not interested"
"Totally fair — most people say that before they understand what we do. Can I ask what you're currently doing for [problem area]?"

### "Send me an email"
"Happy to! So I send something relevant, can I ask — is [problem] something you're actively looking to solve?"

### "We already have a solution"
"That's great! Just curious — if you could wave a magic wand and fix one thing about your current approach, what would it be?"

### "Bad timing"
"I understand. When would be a better time for a quick conversation? I'll put it in the calendar right now."

## Call Metrics to Track
- **Dials per day**: 50-80 for dedicated callers
- **Connect rate**: 5-15% is typical
- **Conversation-to-meeting rate**: 15-25% is strong
- **Best calling times**: Tue-Thu, 8-9am and 4-5pm local time`,
        keyTakeaways: [
          "Use a pattern interrupt in the first 10 seconds",
          "The 30-second pitch: Problem → Impact → Solution → Ask",
          "Every objection is a conversation starter, not an ending",
          "Track your call metrics religiously to improve",
        ],
        quiz: [
          {
            question: "What is a 'pattern interrupt' in cold calling?",
            options: [
              "Calling at unusual times",
              "Acknowledging the interruption to break the automatic 'no' response",
              "Interrupting the prospect while they speak",
              "Using a script that's different from competitors",
            ],
            correctIndex: 1,
            explanation: "A pattern interrupt acknowledges you're calling unexpectedly, which breaks the prospect's automatic rejection response and opens them to listening.",
          },
        ],
      },
    ],
  },
  {
    id: "discovery",
    title: "Discovery & Qualification",
    description: "BANT, MEDDIC, SPIN — master every framework",
    icon: "🔍",
    color: "from-emerald-600 to-teal-600",
    lessons: [
      {
        id: "discovery-1",
        title: "The BANT Framework",
        duration: "8 min",
        content: `# The BANT Framework

BANT is the classic qualification framework. Simple, effective, and universally understood.

## What is BANT?

- **B**udget — Do they have money allocated for this?
- **A**uthority — Are you talking to the decision maker?
- **N**eed — Do they have a real problem you solve?
- **T**imeline — When do they need to make a decision?

## Asking BANT Questions Naturally

Don't interrogate. Weave these into conversation:

### Budget
❌ "What's your budget?"
✅ "What have you invested in solutions like this before?"
✅ "Is there budget allocated for this initiative, or would we need to build a business case?"

### Authority
❌ "Are you the decision maker?"
✅ "Walk me through your typical buying process for something like this."
✅ "Who else would need to be involved in evaluating this?"

### Need
❌ "Do you need our product?"
✅ "What's driving the urgency to solve this now?"
✅ "What happens if you don't address this in the next 6 months?"

### Timeline
❌ "When do you want to buy?"
✅ "Is there a specific event or deadline driving the timeline?"
✅ "Ideally, when would you want to have a solution in place?"

## BANT Scoring

| Score | Criteria |
|-------|----------|
| 4/4 | Hot — fast-track this deal |
| 3/4 | Warm — missing one element, work on it |
| 2/4 | Cool — needs nurturing |
| 1/4 | Cold — park it, revisit later |

## When BANT Falls Short
BANT is great for transactional sales but can be too simplistic for complex enterprise deals. That's where MEDDIC comes in (next lesson).`,
        keyTakeaways: [
          "BANT = Budget, Authority, Need, Timeline",
          "Never ask qualification questions directly — weave them into conversation",
          "Score prospects 1-4 based on BANT criteria",
          "BANT works best for transactional sales; use MEDDIC for enterprise",
        ],
        quiz: [
          {
            question: "What does the 'A' in BANT stand for?",
            options: ["Availability", "Authority", "Agreement", "Automation"],
            correctIndex: 1,
            explanation: "The 'A' stands for Authority — are you speaking with someone who can make or influence the buying decision?",
          },
        ],
      },
      {
        id: "discovery-2",
        title: "MEDDIC for Enterprise Deals",
        duration: "12 min",
        content: `# MEDDIC for Enterprise Deals

MEDDIC is the gold standard for qualifying complex, high-value deals. Used by Salesforce, PTC, and most elite sales orgs.

## The MEDDIC Framework

- **M**etrics — What quantifiable outcomes does the buyer want?
- **E**conomic Buyer — Who controls the budget and final decision?
- **D**ecision Criteria — What factors will they use to evaluate solutions?
- **D**ecision Process — What steps do they go through to buy?
- **I**dentify Pain — What's the core problem driving this initiative?
- **C**hampion — Who inside the org is selling for you when you're not in the room?

## Deep Dive: The Champion

Your champion is your single most important asset in enterprise deals. A true champion:

1. **Has power** — They can influence the decision
2. **Has access** — They can get you to the economic buyer
3. **Has motivation** — They personally benefit from your solution winning
4. **Sells for you** — They advocate when you're not in the room

### Testing Your Champion
Ask: "If we put together a compelling proposal, would you be willing to present it to [Economic Buyer] and recommend us?"

If they hesitate, they're a coach, not a champion. Keep looking.

## MEDDIC in Practice

For every enterprise deal, you should be able to fill in:

> **Metrics**: They want to reduce customer churn by 15% and increase NRR to 120%
> **Economic Buyer**: CFO (Sarah Chen) — controls all software spend > $50K
> **Decision Criteria**: Integration with Salesforce, SOC2 compliance, ROI within 6 months
> **Decision Process**: Eval → POC (2 weeks) → Security review → CFO approval → Legal
> **Identify Pain**: Losing $2M/year to preventable churn, current tool has no predictive capabilities
> **Champion**: VP of CS (Mike Torres) — his bonus is tied to NRR, highly motivated

If you can't fill this in, you don't know your deal well enough.`,
        keyTakeaways: [
          "MEDDIC is essential for enterprise deals over $50K+",
          "Your champion is the most critical element — test if they're real",
          "You should be able to fill in all 6 MEDDIC fields for every deal",
          "A coach gives information; a champion sells for you internally",
        ],
        quiz: [
          {
            question: "What's the difference between a champion and a coach?",
            options: [
              "Champions are more senior",
              "Champions actively sell for you internally; coaches just provide information",
              "There is no difference",
              "Coaches are external consultants",
            ],
            correctIndex: 1,
            explanation: "A coach provides helpful information but won't stick their neck out. A champion has power, access, motivation, and actively advocates for your solution when you're not in the room.",
          },
        ],
      },
    ],
  },
  {
    id: "negotiation",
    title: "Negotiation & Closing",
    description: "Close deals with confidence and maximize value",
    icon: "🤝",
    color: "from-amber-600 to-orange-600",
    lessons: [
      {
        id: "negotiation-1",
        title: "Negotiation Principles",
        duration: "10 min",
        content: `# Negotiation Principles

Great negotiators don't win by being aggressive — they win by being prepared and principled.

## The 5 Rules of BD Negotiation

### 1. Never Negotiate Against Yourself
If they ask for a discount, don't immediately offer one. Ask: "What would make this work for you?" Let them name a number first.

### 2. Trade, Don't Give
Every concession should come with a request:
- "I can do 10% off if we can close by end of month"
- "I can extend the payment terms if we add a 2-year commitment"
- "I can include onboarding at no cost if you do a case study with us"

### 3. Anchor High
The first number sets the frame. Start higher than where you want to land. Research shows anchoring effects are powerful even when the anchor is obviously arbitrary.

### 4. Silence is Your Superpower
After stating your price or making an offer — stop talking. The person who speaks first after a number is thrown out usually loses.

### 5. Know Your BATNA
**B**est **A**lternative **T**o a **N**egotiated **A**greement. If this deal falls through, what's your next best option? The stronger your BATNA, the more power you have.

## Common Closing Techniques

### The Assumptive Close
"Should we start with the annual plan or monthly?"

### The Summary Close
"So we've agreed on X, Y, and Z — shall I send over the contract?"

### The Urgency Close
"This pricing is locked until Friday — want me to hold it for you?"

### The Puppy Dog Close
"Let's start a 14-day pilot — if it doesn't deliver results, no hard feelings."

## What to Do When They Say "Your Price is Too High"
1. Ask: "Compared to what?"
2. Reframe to ROI: "If this saves you $500K/year, is $50K really too much?"
3. Break it down: "That's less than $5 per user per day"
4. Ask what budget they had in mind
5. Offer a smaller scope, not a discount`,
        keyTakeaways: [
          "Never negotiate against yourself — let them go first",
          "Every concession should be a trade, not a gift",
          "Silence after stating your price is incredibly powerful",
          "Know your BATNA before entering any negotiation",
        ],
        quiz: [
          {
            question: "What does BATNA stand for?",
            options: [
              "Best Agreement To Negotiate Around",
              "Best Alternative To a Negotiated Agreement",
              "Business And Trade Negotiation Analysis",
              "Budget Allocation for Trade Negotiation Activities",
            ],
            correctIndex: 1,
            explanation: "BATNA = Best Alternative To a Negotiated Agreement. It's your fallback option if the current negotiation fails, and knowing it gives you leverage.",
          },
        ],
      },
    ],
  },
  {
    id: "partnerships",
    title: "Strategic Partnerships",
    description: "Build alliances that create exponential growth",
    icon: "🌐",
    color: "from-rose-600 to-pink-600",
    lessons: [
      {
        id: "partnerships-1",
        title: "Partnership Strategy 101",
        duration: "10 min",
        content: `# Strategic Partnerships & Alliances

Partnerships are a force multiplier. One great partnership can be worth more than 100 cold emails.

## Types of BD Partnerships

### 1. Channel Partnerships
Partners sell your product to their customers.
- **Example**: HubSpot's Solutions Partner Program
- **Best for**: Scaling distribution without hiring more salespeople

### 2. Technology Partnerships
Integrate your product with complementary tools.
- **Example**: Slack + Salesforce integration
- **Best for**: Increasing product stickiness and reaching new audiences

### 3. Referral Partnerships
Partners send leads your way (and vice versa).
- **Example**: A web design agency referring clients to a CRM vendor
- **Best for**: Low-commitment, easy to start

### 4. Co-Marketing Partnerships
Joint content, webinars, or events.
- **Example**: Co-authored industry report
- **Best for**: Building brand awareness and generating leads

### 5. Strategic/OEM Partnerships
Deep integration where your product is embedded in theirs.
- **Example**: Stripe powering payments inside Shopify
- **Best for**: Enterprise-level, long-term revenue

## The Partnership Evaluation Framework

Score potential partners on:

| Factor | Weight | Score (1-5) |
|--------|--------|-------------|
| Audience overlap | 25% | ? |
| Strategic alignment | 25% | ? |
| Partner's market position | 20% | ? |
| Ease of integration | 15% | ? |
| Revenue potential | 15% | ? |

Only pursue partnerships scoring 3.5+ weighted average.

## Making the First Move

1. **Research** — Understand their business model and what they need
2. **Find the right contact** — BD or Partnerships team, not sales
3. **Lead with value** — "Here's what I can do for YOUR customers"
4. **Propose a pilot** — Start small, prove value, then expand
5. **Document everything** — Partnership agreements matter`,
        keyTakeaways: [
          "Partnerships are a force multiplier for BD",
          "Choose the right partnership type for your goals",
          "Score potential partners objectively before pursuing",
          "Always lead with the value you bring to THEIR customers",
        ],
        quiz: [
          {
            question: "When approaching a potential partner, what should you lead with?",
            options: [
              "Your company's achievements",
              "The revenue they'll make from you",
              "The value you can bring to their customers",
              "A detailed product demo",
            ],
            correctIndex: 2,
            explanation: "Leading with value for their customers shows you understand their business and creates a customer-centric partnership foundation.",
          },
        ],
      },
    ],
  },
  {
    id: "pipeline",
    title: "Pipeline Management",
    description: "Build and manage a predictable revenue pipeline",
    icon: "📊",
    color: "from-violet-600 to-purple-600",
    lessons: [
      {
        id: "pipeline-1",
        title: "Pipeline Fundamentals",
        duration: "10 min",
        content: `# Pipeline Management & CRM Best Practices

Your pipeline is your business. If you can't see it clearly, you can't manage it.

## The Standard BD Pipeline Stages

1. **Lead/Prospect** — Identified, not yet contacted
2. **Contacted** — First outreach made
3. **Engaged** — Responded positively, conversation started
4. **Discovery** — Qualification meeting completed
5. **Proposal** — Solution presented, pricing shared
6. **Negotiation** — Terms being discussed
7. **Closed Won** — Deal signed 🎉
8. **Closed Lost** — Deal lost (always log the reason)

## Pipeline Metrics That Matter

### Coverage Ratio
**Pipeline Value ÷ Quota = Coverage Ratio**
- 3x coverage minimum for healthy pipeline
- 5x if your win rate is below 25%

### Velocity
**Pipeline Velocity = (# Deals × Avg Deal Size × Win Rate) ÷ Sales Cycle Length**

This tells you how much revenue your pipeline generates per day.

### Stage Conversion Rates
Track how deals move between stages:
- Lead → Engaged: 20-30%
- Engaged → Discovery: 50-60%
- Discovery → Proposal: 40-50%
- Proposal → Closed Won: 25-35%

### Pipeline Hygiene
- Review every deal weekly
- If a deal hasn't moved in 2x your average cycle time, it's probably dead
- Update close dates honestly (stop pushing them out)
- Log every interaction in your CRM

## CRM Best Practices

1. **Log every touch** — Calls, emails, meetings. If it's not in the CRM, it didn't happen
2. **Use standardized fields** — Don't rely on free-text notes for critical data
3. **Set next steps** — Every deal should have a clear next action with a date
4. **Clean weekly** — Spend 30 minutes every Friday updating your pipeline
5. **Use tags/labels** — Categorize deals by source, product line, or segment`,
        keyTakeaways: [
          "Maintain 3-5x pipeline coverage of your quota",
          "Pipeline velocity tells you revenue generated per day",
          "If it's not in the CRM, it didn't happen",
          "Clean your pipeline every Friday — no exceptions",
        ],
        quiz: [
          {
            question: "What is the minimum recommended pipeline coverage ratio?",
            options: ["1x", "2x", "3x", "5x"],
            correctIndex: 2,
            explanation: "3x pipeline coverage is the minimum for a healthy pipeline. If your win rate is low (<25%), you need 5x or more.",
          },
        ],
      },
    ],
  },
  {
    id: "networking",
    title: "Networking & Relationships",
    description: "Build a network that opens doors",
    icon: "🤝",
    color: "from-sky-600 to-blue-600",
    lessons: [
      {
        id: "networking-1",
        title: "Networking That Actually Works",
        duration: "8 min",
        content: `# Networking & Relationship Building

Your network is your net worth — especially in BD. But most people network wrong.

## The Give-First Philosophy

Stop networking to "get." Start networking to give.

**The 5-5-5 Rule**: Every week:
- Send 5 helpful articles/resources to contacts
- Make 5 introductions between people in your network
- Congratulate 5 people on wins (promotions, funding, launches)

## Where to Network (ranked by ROI)

1. **Industry conferences** — High-quality, concentrated contacts
2. **Private communities** — Slack groups, paid masterminds
3. **LinkedIn** — Daily engagement on target accounts' content
4. **Local meetups** — Lower volume but deeper relationships
5. **Online events** — Convenient but harder to build real rapport

## The Follow-Up System

Most people meet someone, exchange cards, and never follow up. Don't be most people.

### Within 24 hours:
- Connect on LinkedIn with a personalized note
- Send a brief "great meeting you" message
- Reference something specific from your conversation

### Within 1 week:
- Share something valuable (article, intro, resource)
- No selling — pure value

### Monthly:
- Stay on their radar with occasional touchpoints
- Comment on their content
- Share their wins

## Building Your Personal Board of Advisors

Every BD pro needs:
- A **mentor** in a senior BD/sales role
- A **peer** for accountability and idea-sharing
- A **connector** who knows everyone
- An **industry expert** for market insights
- A **challenger** who pushes your thinking`,
        keyTakeaways: [
          "Give first, always — the 5-5-5 rule",
          "Follow up within 24 hours or the connection fades",
          "Build a personal board of advisors for different perspectives",
          "Industry conferences have the highest networking ROI",
        ],
        quiz: [
          {
            question: "What is the 5-5-5 networking rule?",
            options: [
              "Attend 5 events, meet 5 people, close 5 deals per week",
              "Send 5 resources, make 5 intros, congratulate 5 people weekly",
              "Spend 5 hours, on 5 platforms, 5 days a week",
              "Connect with 5 people at 5 events in 5 months",
            ],
            correctIndex: 1,
            explanation: "The 5-5-5 rule: each week, send 5 helpful resources, make 5 introductions, and congratulate 5 people on their wins. It's about giving, not getting.",
          },
        ],
      },
    ],
  },
  {
    id: "market-research",
    title: "Market Research & Analysis",
    description: "Understand markets, competitors, and opportunities",
    icon: "📈",
    color: "from-teal-600 to-emerald-600",
    lessons: [
      {
        id: "research-1",
        title: "Competitive Intelligence",
        duration: "10 min",
        content: `# Market Research & Competitive Analysis

You can't sell effectively if you don't understand the landscape. Market research is a BD superpower.

## The Competitive Intelligence Framework

### 1. Identify Your Competitors
- **Direct** — Same product, same market
- **Indirect** — Different product, same problem
- **Future** — Adjacent companies that could enter your space

### 2. Analyze Their Positioning
For each competitor, document:
- Value proposition (from their website)
- Target customer (from their case studies)
- Pricing model (if public)
- Key differentiators
- Weaknesses/complaints (G2, Trustpilot, Reddit)

### 3. Create Battle Cards
One-page competitive battle cards for your sales team:
- **Us vs Them** — Side-by-side comparison
- **Their likely pitch** — What they'll say about themselves
- **Our counter** — How to reframe
- **Landmines** — Questions to ask that expose their weaknesses
- **Traps to avoid** — Where they're genuinely better

## Market Sizing (TAM/SAM/SOM)

- **TAM** (Total Addressable Market) — Everyone who could potentially buy
- **SAM** (Serviceable Addressable Market) — Those you can realistically reach
- **SOM** (Serviceable Obtainable Market) — What you can actually capture

### Quick TAM Calculation
\`Number of potential customers × Average annual contract value = TAM\`

## Research Sources
- **Industry reports**: Gartner, Forrester, McKinsey
- **Review sites**: G2, Capterra, TrustRadius
- **SEC filings**: 10-K reports for public competitors
- **Job postings**: What competitors are hiring for reveals strategy
- **Social listening**: What customers say about competitors online
- **Your own customers**: Ask why they chose you over alternatives`,
        keyTakeaways: [
          "Create battle cards for every major competitor",
          "Monitor competitors' job postings to understand their strategy",
          "TAM/SAM/SOM helps you size opportunities realistically",
          "Customer feedback is your best competitive intelligence source",
        ],
        quiz: [
          {
            question: "What does SAM stand for in market sizing?",
            options: [
              "Strategic Addressable Market",
              "Serviceable Addressable Market",
              "Sales Aligned Market",
              "Standard Available Market",
            ],
            correctIndex: 1,
            explanation: "SAM = Serviceable Addressable Market — the portion of TAM that you can realistically reach with your current business model and distribution.",
          },
        ],
      },
    ],
  },
  {
    id: "pricing",
    title: "Pricing & Value Selling",
    description: "Sell on value, not price — and win every time",
    icon: "💰",
    color: "from-yellow-600 to-amber-600",
    lessons: [
      {
        id: "pricing-1",
        title: "Value Selling Framework",
        duration: "10 min",
        content: `# Pricing Strategy & Value Selling

Price is what you pay. Value is what you get. Your job is to make the value so clear that the price becomes irrelevant.

## The Value Selling Formula

**Value = (Business Impact × Confidence) - (Price + Risk)**

Your job is to:
- **Increase Business Impact** — Quantify the ROI
- **Increase Confidence** — Social proof, case studies, pilots
- **Reduce Risk** — Guarantees, phased rollouts, SLAs

## Quantifying Value: The ROI Calculator

Help your prospect build their own ROI:

1. **Current cost of the problem**: "How much is this costing you today?"
2. **Time savings**: "How many hours per week does your team spend on this?"
3. **Revenue impact**: "What would a 10% improvement mean in revenue?"
4. **Risk reduction**: "What's the cost if this goes wrong?"

### Example ROI Conversation:
> "You mentioned your team spends 20 hours/week on manual data entry. At an average cost of $50/hour, that's $52,000/year. Our solution reduces that by 80%, saving you $41,600 annually. The investment is $24,000/year — that's a 73% ROI in year one, and the savings compound as you scale."

## Pricing Objection Responses

### "Can you do better on price?"
"I want to make sure we're comparing apples to apples. Let's revisit the value we outlined — you're looking at [$X] in savings/revenue. Does the ROI still make sense?"

### "Competitor X is cheaper"
"They often are — and there's a reason. Let me share what our customers who switched from them tell us..."

### "We need to stay within budget"
"I understand. Let's look at what scope would fit within your budget, and we can phase in the rest over time."

## Never Discount Without a Reason
Discounts train buyers to always ask for discounts. If you must discount:
- Get something in return (longer commitment, case study, referral)
- Reduce scope instead of price
- Offer a time-limited promotion tied to a business reason`,
        keyTakeaways: [
          "Value = (Business Impact × Confidence) - (Price + Risk)",
          "Always quantify ROI in the prospect's own terms",
          "Never discount without getting something in return",
          "Reduce scope instead of price when budget is tight",
        ],
        quiz: [
          {
            question: "What is the Value Selling Formula?",
            options: [
              "Value = Price - Cost",
              "Value = Features × Quality",
              "Value = (Business Impact × Confidence) - (Price + Risk)",
              "Value = Revenue ÷ Customers",
            ],
            correctIndex: 2,
            explanation: "The Value Selling Formula shows that perceived value increases with business impact and confidence, and decreases with price and risk.",
          },
        ],
      },
    ],
  },
  {
    id: "account-management",
    title: "Account Management",
    description: "Grow and retain your most valuable accounts",
    icon: "👥",
    color: "from-indigo-600 to-violet-600",
    lessons: [
      {
        id: "account-1",
        title: "Account Growth Strategy",
        duration: "10 min",
        content: `# Account Management & Expansion

Acquiring a new customer costs 5-7x more than expanding an existing one. Account management is where BD pros build lasting revenue.

## The Account Health Framework

Monitor these signals for every key account:

### Green (Healthy) 🟢
- Regular usage/engagement
- Multiple stakeholders involved
- Expanding use cases
- Responsive to communication
- Providing referrals

### Yellow (At Risk) 🟡
- Usage declining
- Champion left the company
- Budget review mentioned
- Slow response times
- Competitor mentioned

### Red (Critical) 🔴
- Significant usage drop
- Escalations/complaints
- Contract renewal at risk
- Key stakeholder ghosting
- Actively evaluating alternatives

## Expansion Strategies

### 1. Land and Expand
Start with one team or use case, prove value, then expand to other departments.

### 2. Upsell
Move customers to higher tiers with more features or capacity.

### 3. Cross-sell
Introduce complementary products or services.

### 4. Price Increase
Annual price increases of 3-7% are standard — tie them to added value.

## The QBR (Quarterly Business Review)

Every key account should have a QBR covering:

1. **Results delivered** — Concrete metrics and ROI
2. **Usage trends** — What's working, what's underutilized
3. **Upcoming goals** — What does the customer need next quarter?
4. **Expansion opportunities** — Natural segue from their goals to your solutions
5. **Risks and concerns** — Address proactively

## The Account Plan Template

For each strategic account, maintain:
- Account overview and org chart
- Key stakeholders and their priorities
- Current products/services in use
- Whitespace (what they could buy but haven't)
- Competitive threats
- 12-month expansion roadmap
- Risk mitigation plan`,
        keyTakeaways: [
          "Expanding existing accounts is 5-7x cheaper than acquiring new ones",
          "Monitor account health with Green/Yellow/Red signals",
          "Run QBRs for every key account — no exceptions",
          "Maintain detailed account plans with expansion roadmaps",
        ],
        quiz: [
          {
            question: "Which is a 'Yellow' (at-risk) signal for an account?",
            options: [
              "They're expanding to new departments",
              "Their champion left the company",
              "They're providing referrals",
              "Usage is increasing",
            ],
            correctIndex: 1,
            explanation: "A champion leaving is a critical yellow signal. Your internal advocate is gone, and the replacement may not be bought in. Act immediately to build new relationships.",
          },
        ],
      },
    ],
  },
  {
    id: "metrics",
    title: "BD Metrics & KPIs",
    description: "Measure what matters and optimize relentlessly",
    icon: "📉",
    color: "from-cyan-600 to-sky-600",
    lessons: [
      {
        id: "metrics-1",
        title: "Essential BD Metrics",
        duration: "8 min",
        content: `# BD Metrics & KPIs

What gets measured gets managed. But don't measure everything — measure what drives decisions.

## The BD Metrics Hierarchy

### Activity Metrics (Leading Indicators)
- Emails sent per day
- Calls made per day
- LinkedIn messages sent
- Meetings booked per week
- Proposals sent per week

### Pipeline Metrics (Health Indicators)
- Total pipeline value
- Pipeline coverage ratio (pipeline ÷ quota)
- Average deal size
- Number of deals per stage
- Pipeline velocity

### Outcome Metrics (Lagging Indicators)
- Revenue closed (MRR/ARR)
- Win rate (deals won ÷ deals worked)
- Average sales cycle length
- Customer acquisition cost (CAC)
- Customer lifetime value (LTV)
- LTV:CAC ratio (should be > 3:1)

## Building Your Personal Dashboard

Track these weekly:

| Metric | Target | Actual | Status |
|--------|--------|--------|--------|
| Meetings booked | 10/week | ? | 🟢🟡🔴 |
| Pipeline added | $100K/week | ? | 🟢🟡🔴 |
| Pipeline coverage | 3x+ | ? | 🟢🟡🔴 |
| Win rate | 25%+ | ? | 🟢🟡🔴 |
| Avg deal size | $25K+ | ? | 🟢🟡🔴 |

## The Funnel Math Exercise

Work backwards from your quota:

> **Annual Quota**: $1M
> **Average Deal Size**: $25K → Need 40 deals/year
> **Win Rate**: 25% → Need 160 qualified opportunities
> **Meeting-to-Opportunity Rate**: 50% → Need 320 meetings
> **Outreach-to-Meeting Rate**: 5% → Need 6,400 outreach touches
> **Working Days**: 250 → Need ~26 outreach touches per day

This math exercise makes your daily activities crystal clear.`,
        keyTakeaways: [
          "Activity metrics are leading indicators — they predict future results",
          "LTV:CAC ratio should be at least 3:1",
          "Do the funnel math exercise to know your daily activity targets",
          "Track metrics weekly and review trends monthly",
        ],
        quiz: [
          {
            question: "What is a healthy LTV:CAC ratio?",
            options: ["1:1", "2:1", "3:1 or higher", "10:1 minimum"],
            correctIndex: 2,
            explanation: "A healthy LTV:CAC ratio is 3:1 or higher, meaning the lifetime value of a customer is at least 3x what it costs to acquire them.",
          },
        ],
      },
    ],
  },
  {
    id: "personal-brand",
    title: "Personal Branding for BD",
    description: "Become the go-to person in your space",
    icon: "⭐",
    color: "from-fuchsia-600 to-pink-600",
    lessons: [
      {
        id: "brand-1",
        title: "Building Your BD Brand",
        duration: "8 min",
        content: `# Personal Branding for BD Professionals

In BD, YOU are the product. Before they buy your solution, they buy you.

## Why Personal Branding Matters in BD

- Inbound leads come to YOU instead of you chasing them
- Prospects trust you before the first call
- You become the obvious choice in your space
- Your network grows exponentially
- You're recession-proof — great personal brands always land

## The LinkedIn Playbook

LinkedIn is the #1 platform for BD personal branding.

### Optimize Your Profile
- **Headline**: Not your job title. Your value prop. "I help B2B SaaS companies build predictable revenue pipelines"
- **Banner**: Professional, branded, includes a CTA
- **About**: Story-driven, customer-focused, includes results
- **Featured**: Pin your best content, case studies, or lead magnets
- **Experience**: Written as impact statements, not job descriptions

### Content Strategy (The 4-1-1 Rule)
For every 6 posts:
- 4 Educational/valuable posts (frameworks, tips, lessons)
- 1 Personal story or opinion
- 1 Promotional (your product/company)

### Posting Cadence
- Minimum 3x per week to build momentum
- Best times: Tue-Thu, 7-9am in your target timezone
- Engage on others' posts for 15 min before and after posting

## Content Formats That Work

1. **Frameworks** — "The 3-step process I use to..."
2. **Contrarian takes** — "Unpopular opinion: cold calling isn't dead"
3. **Storytelling** — "A prospect told me no 7 times. Here's what happened next..."
4. **Data/results** — "We tested 10,000 cold emails. Here's what worked."
5. **Lessons learned** — "3 mistakes I made in my first BD role"

## Beyond LinkedIn

- **Twitter/X** — For thought leadership and real-time engagement
- **Newsletter** — Own your audience (Substack, Beehiiv)
- **Podcast guesting** — Borrow other people's audiences
- **Speaking** — Conference talks establish authority
- **Writing** — Blog posts and guest articles for SEO`,
        keyTakeaways: [
          "Your LinkedIn headline should be a value prop, not a job title",
          "Follow the 4-1-1 content rule: 4 educational, 1 personal, 1 promotional",
          "Post at least 3x per week on LinkedIn to build momentum",
          "Own your audience through a newsletter, don't just rent attention",
        ],
        quiz: [
          {
            question: "What should your LinkedIn headline be?",
            options: [
              "Your job title and company",
              "A value proposition for your target audience",
              "Your years of experience",
              "Your email address",
            ],
            correctIndex: 1,
            explanation: "Your LinkedIn headline should be a value proposition, not a job title. 'I help B2B SaaS companies build predictable pipelines' > 'Business Development Manager at Acme Corp'.",
          },
        ],
      },
    ],
  },
];
