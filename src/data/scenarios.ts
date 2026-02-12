export interface ScenarioChoice {
  text: string;
  isCorrect: boolean;
  feedback: string;
}

export interface Scenario {
  id: string;
  title: string;
  category: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  situation: string;
  choices: ScenarioChoice[];
}

export const scenarios: Scenario[] = [
  {
    id: "s1",
    title: "The Gatekeeper",
    category: "Cold Calling",
    difficulty: "Beginner",
    situation: "You're calling the VP of Sales at a mid-size SaaS company. The executive assistant answers: \"I'm sorry, they're in meetings all day. Can I take a message?\"",
    choices: [
      { text: "\"Sure, please have them call me back.\" Leave your number and hope.", isCorrect: false, feedback: "They won't call back. You've lost all control of the interaction." },
      { text: "\"I understand they're busy. I'm actually reaching out because [specific trigger event]. Would it be better to try them early tomorrow morning, or would email be more effective?\"", isCorrect: true, feedback: "Perfect! You showed empathy, gave a reason, and asked for an alternative path forward while keeping control." },
      { text: "\"This is really urgent — can you interrupt them? It'll only take 2 minutes.\"", isCorrect: false, feedback: "Never lie about urgency. This damages trust and the gatekeeper will remember you negatively." },
      { text: "\"Can I just send them a LinkedIn message instead?\"", isCorrect: false, feedback: "You're giving up too easily. The gatekeeper can actually help you — use them as an ally." },
    ],
  },
  {
    id: "s2",
    title: "The Budget Objection",
    category: "Negotiation",
    difficulty: "Intermediate",
    situation: "You've just presented your proposal for $48,000/year. The prospect says: \"This looks great, but honestly, it's about 40% over our budget. We were thinking more like $28,000.\"",
    choices: [
      { text: "\"Let me talk to my manager and see what we can do.\" Offer to come back with a discount.", isCorrect: false, feedback: "Never negotiate against yourself. You don't even know if they'll buy at $28K. You're leaving money on the table." },
      { text: "\"I understand budget is a factor. Let's revisit the ROI — you mentioned this problem costs you roughly $200K/year. Even at $48K, that's a 4x return. Which parts of the solution are most critical to you? We could potentially phase the rollout.\"", isCorrect: true, feedback: "Excellent! You reframed to value, confirmed ROI, and offered scope adjustment instead of a discount. This protects your pricing integrity." },
      { text: "\"$28K it is — let's get started!\" Accept their number to close the deal fast.", isCorrect: false, feedback: "A 40% discount with no pushback destroys your credibility and leaves massive revenue on the table. They'd also wonder why it was $48K in the first place." },
      { text: "\"Our pricing is firm. Take it or leave it.\"", isCorrect: false, feedback: "Too aggressive. You'll lose the deal and the relationship. There's middle ground between caving and stonewalling." },
    ],
  },
  {
    id: "s3",
    title: "The Champion Test",
    category: "Enterprise Sales",
    difficulty: "Advanced",
    situation: "You've been working a $150K enterprise deal for 3 months. Your main contact (Director of Ops) has been enthusiastic, but you've never met the CFO who holds budget authority. You ask: \"Would you be willing to set up a meeting with Sarah (CFO) to present our business case?\" They respond: \"Oh, I don't think that's necessary yet. Let me handle things internally.\"",
    choices: [
      { text: "\"Okay, sounds good! Let me know how it goes.\" Trust them to handle it.", isCorrect: false, feedback: "Danger! This person is a coach, not a champion. They're either unable or unwilling to get you to the economic buyer. This deal is at serious risk." },
      { text: "\"I appreciate that. Help me understand — what would Sarah need to see to feel confident about this investment? I want to make sure you have everything you need to make the strongest case internally.\"", isCorrect: true, feedback: "Smart! You're testing whether they truly have access and influence while offering to help them succeed. If they can't answer what the CFO needs, they're not a real champion." },
      { text: "\"I really need to be in that meeting. Can I reach out to Sarah directly?\"", isCorrect: false, feedback: "Going around your contact is risky — it can damage the relationship. Better to equip them or find another path to the CFO." },
      { text: "\"If we can't meet the CFO, we should probably put this deal on hold.\"", isCorrect: false, feedback: "Too aggressive. You're threatening rather than problem-solving. There may be valid reasons they want to handle it internally first." },
    ],
  },
  {
    id: "s4",
    title: "The Competitor Trap",
    category: "Discovery",
    difficulty: "Intermediate",
    situation: "During a discovery call, the prospect says: \"We're also evaluating [Competitor X]. They seem to have a similar product at a lower price point. Why should we go with you?\"",
    choices: [
      { text: "\"Oh, Competitor X? They're terrible. Let me tell you all the reasons they fail...\"", isCorrect: false, feedback: "Never trash competitors. It makes you look insecure and unprofessional. Prospects will wonder what you say about them behind their back." },
      { text: "\"That's a great question. Rather than me comparing us, can I ask — what are the top 3 things you're looking for in a solution? Let me show you how we stack up on what matters most to YOU.\"", isCorrect: true, feedback: "Perfect! You pivoted from a feature comparison to understanding their priorities. Now you can sell to their specific needs, not generic differentiation." },
      { text: "\"We're definitely the better product. Here's a feature comparison chart...\"", isCorrect: false, feedback: "Feature comparisons often backfire — you don't control the criteria. Better to understand their priorities and sell to those." },
      { text: "\"Price isn't everything. You get what you pay for.\"", isCorrect: false, feedback: "This sounds dismissive and doesn't address their concern. You need to demonstrate why the value justifies any price difference." },
    ],
  },
  {
    id: "s5",
    title: "The Partnership Pitch",
    category: "Strategic Partnerships",
    difficulty: "Advanced",
    situation: "You're meeting with the BD lead at a complementary SaaS company. You want to propose a co-selling partnership. They ask: \"We get partnership requests every week. What makes this different?\"",
    choices: [
      { text: "\"We have a great product with strong NPS scores. Your customers would love it.\"", isCorrect: false, feedback: "This is about you, not them. They want to know what's in it for THEIR business and THEIR customers." },
      { text: "\"I've done my research. You have 2,000+ customers in the mid-market segment, and 60% of them likely face [specific problem we solve]. I've already talked to 3 of your customers who confirmed this pain. Here's my proposal: we co-sell to your base, you earn 20% referral revenue, and your customers get a better outcome. I've drafted a pilot plan for 30 days.\"", isCorrect: true, feedback: "Outstanding! You showed you did your homework, validated the opportunity with their actual customers, presented a clear value prop for them, and came with a concrete next step." },
      { text: "\"We're the market leader — partnering with us would be great for your brand.\"", isCorrect: false, feedback: "Arrogant and one-sided. Even if true, it doesn't address what the partnership does for their revenue or customers." },
      { text: "\"Let's start with a simple referral agreement and see how it goes.\"", isCorrect: false, feedback: "Too vague and low-commitment. You haven't shown them WHY they should partner with you. Always lead with research and value." },
    ],
  },
  {
    id: "s6",
    title: "The Ghosted Prospect",
    category: "Pipeline Management",
    difficulty: "Beginner",
    situation: "A prospect who was highly engaged — attending demos, asking great questions — has gone completely silent. It's been 2 weeks since your last email, and 3 follow-ups have gone unanswered.",
    choices: [
      { text: "Send another follow-up: \"Just checking in! Wanted to see if you had any questions about the proposal.\"", isCorrect: false, feedback: "\"Just checking in\" is the most ignored phrase in sales. It provides no value and no reason to respond." },
      { text: "Send a breakup email: \"Hey [Name], I haven't heard back and want to be respectful of your time. I'll assume the timing isn't right and close out my notes. If [problem] becomes a priority again, I'm a quick email away. Wishing you the best with [specific initiative they mentioned].\"", isCorrect: true, feedback: "The breakup email works because it removes pressure, triggers loss aversion, and shows professionalism. It's often the highest-converting email in a sequence." },
      { text: "Call their office and demand to speak with them immediately.", isCorrect: false, feedback: "Aggressive follow-up destroys relationships. They went silent for a reason — maybe budget changed, priorities shifted, or they're just busy." },
      { text: "Move on completely and mark the deal as lost.", isCorrect: false, feedback: "Don't give up without one final attempt. The breakup email often re-engages silent prospects. And even if they don't respond now, you've left the door open professionally." },
    ],
  },
  {
    id: "s7",
    title: "The Multi-Threading Challenge",
    category: "Enterprise Sales",
    difficulty: "Advanced",
    situation: "You're in a $250K deal with a Fortune 500. Your single contact (a Senior Manager) has been your only touchpoint. They just told you: \"I'm being restructured into a different division next month.\" Your deal depends on them.",
    choices: [
      { text: "Ask them to introduce you to their replacement before they transition.", isCorrect: false, feedback: "Necessary but not sufficient. You're still single-threaded. You should have been multi-threading from day one." },
      { text: "\"Thank you for letting me know. Before the transition, could you help me with three things: (1) introduce me to your replacement, (2) connect me with the other stakeholders who've been involved — [names from the org chart], and (3) help me document the business case we've built so it survives the transition?\"", isCorrect: true, feedback: "Excellent! You're multi-threading (connecting with multiple stakeholders), preserving institutional knowledge, and creating continuity. This is how you protect enterprise deals." },
      { text: "\"No worries, I'm sure the deal will continue with whoever takes over.\"", isCorrect: false, feedback: "This is dangerously passive. Without your champion, this deal is effectively dead unless you immediately build new relationships." },
      { text: "Escalate directly to their VP to ensure deal continuity.", isCorrect: false, feedback: "Going above your contact without their involvement is risky. Work WITH them to multi-thread, not around them." },
    ],
  },
  {
    id: "s8",
    title: "The Networking Event",
    category: "Networking",
    difficulty: "Beginner",
    situation: "You're at an industry conference and spot someone you've been wanting to connect with — a VP of BD at a company that would be an ideal partnership target. They're standing alone at the coffee station.",
    choices: [
      { text: "Walk up and immediately pitch your product: \"Hi! I'm with [company] and I think we'd be a great fit for your business...\"", isCorrect: false, feedback: "Never lead with a pitch at networking events. It's a conversation killer. People go to conferences to connect, not to be sold to." },
      { text: "\"Hi, I'm [name]. Are you enjoying the conference so far? I really liked the panel on [topic]. What brought you here today?\" Start a genuine conversation, find common ground, and exchange details to continue the relationship.", isCorrect: true, feedback: "Perfect! You're being human first, professional second. Starting with genuine curiosity builds rapport. The business conversation will happen naturally." },
      { text: "Connect with them on LinkedIn right there and send a message later instead.", isCorrect: false, feedback: "You're missing a golden opportunity for face-to-face connection, which is far more memorable and trust-building than a digital message." },
      { text: "Wait for a better moment — maybe they'll end up at your table during lunch.", isCorrect: false, feedback: "Don't wait for the 'perfect' moment. They're standing alone at the coffee station — this IS the perfect moment. Fortune favors the bold." },
    ],
  },
];
