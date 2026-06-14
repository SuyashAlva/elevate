import { CoachMessage } from '../types';

interface CoachResponse {
  category: string;
  responses: string[];
}

const coachResponses: CoachResponse[] = [
  {
    category: 'greeting',
    responses: [
      "Hey champion! 🌟 Ready to crush it today? Let's review your goals and make a game plan.",
      "Welcome back! 💪 I've been tracking your progress and I'm impressed. Let's keep this momentum going!",
      "Good to see you! 🚀 Every day you show up is a win. What are we focusing on today?",
      "Hey there, warrior! ⚡ Your consistency is building something incredible. Let's dive in!",
    ],
  },
  {
    category: 'motivation',
    responses: [
      "Remember: you're not competing with anyone but yesterday's version of yourself. Every small step counts. 🏔️",
      "The fact that you're here, working on yourself, puts you ahead of 99% of people. Keep going! 🔥",
      "Think about where you were a month ago. See that progress? That's all you. And it's only going to accelerate. 📈",
      "Champions aren't born in the spotlight — they're built in the quiet mornings, the late nights, the moments nobody sees. You're building. 🏗️",
      "Your future self is going to look back at this exact moment and be so grateful you didn't give up. 💎",
      "Discipline is choosing between what you want now and what you want most. You're making the right choices. 🎯",
    ],
  },
  {
    category: 'habit-suggestion',
    responses: [
      "Based on your goals, I'd suggest adding a morning routine habit. Even 10 minutes of intentional time in the morning can transform your entire day. Try: wake up → hydrate → 5 min meditation → journal 3 gratitudes. 🌅",
      "Have you tried time-blocking? Create a habit of planning your top 3 priorities each morning. This alone can 10x your productivity. 📋",
      "I'd recommend adding a 'no phone first hour' habit. The first 60 minutes of your day shape everything that follows. Use that time for yourself. 📵",
      "Consider adding an evening wind-down routine: no screens after 9 PM, light stretching, and reviewing tomorrow's goals. Quality sleep is the ultimate performance hack. 🌙",
      "A reading habit — even just 15 minutes a day — compounds incredibly. That's about 20 books a year. Imagine the knowledge! 📚",
    ],
  },
  {
    category: 'goal-suggestion',
    responses: [
      "Let's set a 30-day challenge! Pick one area of your life and commit to daily action for 30 days straight. The compound effect will blow your mind. 🎯",
      "I'd suggest breaking your big goals into weekly milestones. Each Sunday, set 3 specific targets for the week. This makes the impossible feel achievable. 📊",
      "Have you considered a 'skill stacking' goal? Instead of mastering one thing, combine 2-3 complementary skills. The intersection of skills is where real value is created. 🧩",
      "Try setting a 'keystone goal' — one goal that, when achieved, makes everything else easier. Often it's fitness or sleep. What's yours? 🗝️",
    ],
  },
  {
    category: 'daily-plan',
    responses: [
      "Here's your optimized day plan:\n\n🌅 Morning (6-9 AM)\n• Wake up, hydrate, 10 min meditation\n• Review today's goals\n• Complete your hardest task first\n\n☀️ Midday (9 AM - 1 PM)\n• Deep work blocks (90 min on, 15 min off)\n• Healthy lunch, short walk\n\n🌤️ Afternoon (1-6 PM)\n• Lighter tasks and meetings\n• Exercise or workout\n• Learning time (30 min)\n\n🌙 Evening (6-10 PM)\n• Quality time / relationships\n• Journal & reflect\n• Plan tomorrow\n• No screens 1 hour before bed",
      "Power Day Protocol:\n\n⚡ 5:30 AM - Wake + Cold Water\n🧘 5:45 AM - Meditation (10 min)\n📝 6:00 AM - Journal + Gratitude\n💪 6:30 AM - Workout (45 min)\n🥗 7:30 AM - Power Breakfast\n🎯 8:00 AM - #1 Priority Task\n💻 9:30 AM - Deep Work Block\n☕ 11:00 AM - Break + Hydrate\n💻 11:15 AM - Deep Work Block 2\n🍽️ 12:30 PM - Lunch + Walk\n📚 1:30 PM - Learning / Growth\n💻 2:00 PM - Collaborative Work\n🏃 5:00 PM - Movement / Exercise\n👨‍👩‍👧 6:00 PM - Relationships\n📖 8:00 PM - Reading\n🌙 9:00 PM - Wind Down\n😴 10:00 PM - Sleep",
    ],
  },
  {
    category: 'encouragement',
    responses: [
      "I see your streak growing! 🔥 That's not just a number — it's proof that you have what it takes. Discipline is becoming your identity.",
      "You've been crushing your tasks lately! 💪 Your completion rate is impressive. The compound effect of these daily wins is building something extraordinary.",
      "Look at your progress chart — that's an upward trajectory! 📈 Every data point represents a choice you made to be better. That's powerful.",
      "Your consistency is your superpower. Most people start strong and fade. You're still here, still grinding, still growing. That's rare. That's you. ⭐",
    ],
  },
  {
    category: 'reflection',
    responses: [
      "Take a moment to reflect: What's one thing you did today that made you proud? Even small wins matter. Write it down — you're building evidence of your capability. 🪞",
      "Here's a powerful question: If the best version of you was living this day, what would they do differently? Now go do that thing. 🎯",
      "Think about your 'why'. Why are you doing this? When the motivation fades (and it will), your 'why' is what keeps you moving. Write it somewhere visible. ❤️",
      "Rate your energy on 1-10 today. If it's low, that's okay. Focus on recovery and self-care. High performers know rest is productive. 🔋",
    ],
  },
];

const fallbackResponses = [
  "That's a great thought! Let me share something that might help — consistency beats intensity every time. Keep showing up, and the results will come. 🌟",
  "I hear you! Remember, this journey is a marathon, not a sprint. Every step matters, even the small ones. Keep moving forward. 💪",
  "Interesting perspective! Here's what I've seen work for high performers: focus on systems, not goals. Build the habits, and the results follow naturally. ⚙️",
  "Great question! The key is to start small and build momentum. A tiny habit done consistently is infinitely more powerful than a big effort done once. 🌱",
];

export function getCoachResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase();

  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    const category = coachResponses.find((c) => c.category === 'greeting')!;
    return category.responses[Math.floor(Math.random() * category.responses.length)];
  }

  if (lowerMessage.includes('motivat') || lowerMessage.includes('inspire') || lowerMessage.includes('help')) {
    const category = coachResponses.find((c) => c.category === 'motivation')!;
    return category.responses[Math.floor(Math.random() * category.responses.length)];
  }

  if (lowerMessage.includes('habit') || lowerMessage.includes('routine') || lowerMessage.includes('suggest')) {
    const category = coachResponses.find((c) => c.category === 'habit-suggestion')!;
    return category.responses[Math.floor(Math.random() * category.responses.length)];
  }

  if (lowerMessage.includes('goal') || lowerMessage.includes('target') || lowerMessage.includes('achiev')) {
    const category = coachResponses.find((c) => c.category === 'goal-suggestion')!;
    return category.responses[Math.floor(Math.random() * category.responses.length)];
  }

  if (lowerMessage.includes('plan') || lowerMessage.includes('schedule') || lowerMessage.includes('day')) {
    const category = coachResponses.find((c) => c.category === 'daily-plan')!;
    return category.responses[Math.floor(Math.random() * category.responses.length)];
  }

  if (lowerMessage.includes('how am i') || lowerMessage.includes('progress') || lowerMessage.includes('doing')) {
    const category = coachResponses.find((c) => c.category === 'encouragement')!;
    return category.responses[Math.floor(Math.random() * category.responses.length)];
  }

  if (lowerMessage.includes('think') || lowerMessage.includes('feel') || lowerMessage.includes('reflect')) {
    const category = coachResponses.find((c) => c.category === 'reflection')!;
    return category.responses[Math.floor(Math.random() * category.responses.length)];
  }

  return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
}

export function getInitialCoachMessage(): CoachMessage {
  return {
    id: 'initial',
    role: 'coach',
    content: "Hey! 👋 I'm your AI Coach. I'm here to help you level up every area of your life.\n\nI can help you with:\n🎯 Setting powerful goals\n⚡ Building winning habits\n📋 Creating daily plans\n💪 Staying motivated\n🪞 Reflecting on your journey\n\nWhat would you like to work on today?",
    timestamp: new Date().toISOString(),
  };
}
