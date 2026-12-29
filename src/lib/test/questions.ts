export const PAIRS = [
  ["E", "I"],
  ["S", "N"],
  ["T", "F"],
  ["J", "P"],
] as const;

export type Pole = (typeof PAIRS)[number][number];
export type Option = { text: string; pole: Pole };
export type Question = { id: string; prompt: string; a: Option; b: Option };

/** Saved with every result. Raise it whenever a question or its scoring changes. */
export const TEST_VERSION = 1;

/**
 * 13 questions per pair, one point each. Keep the count odd: that is what makes ties impossible.
 * The order rotates through the four pairs, and which side comes first varies.
 */
export const questions: Question[] = [
  {
    id: "ei01",
    prompt: "A free evening opens up out of nowhere. What sounds best?",
    a: { text: "Messaging people to see who's around", pole: "E" },
    b: { text: "Having the place to myself", pole: "I" },
  },
  {
    id: "sn01",
    prompt: "A flat-pack bookshelf arrives. You:",
    a: { text: "Glance at the picture and work it out", pole: "N" },
    b: { text: "Follow the steps in order", pole: "S" },
  },
  {
    id: "tf01",
    prompt: "A friend shows you a business plan with a big flaw. You start with:",
    a: { text: "The flaw", pole: "T" },
    b: { text: "What you like about it", pole: "F" },
  },
  {
    id: "jp01",
    prompt: "The night before a flight, your suitcase is:",
    a: { text: "Open on the floor", pole: "P" },
    b: { text: "Packed and by the door", pole: "J" },
  },
  {
    id: "ei02",
    prompt: "You've just had great news. What's your first move?",
    a: { text: "Enjoy it quietly for a while", pole: "I" },
    b: { text: "Call someone right away", pole: "E" },
  },
  {
    id: "sn02",
    prompt: "A friend just saw a film. What do you ask first?",
    a: { text: "What happens in it?", pole: "S" },
    b: { text: "What's it really about?", pole: "N" },
  },
  {
    id: "tf02",
    prompt: "Two teammates disagree and look at you. You try to:",
    a: { text: "Make sure both feel heard", pole: "F" },
    b: { text: "Work out who has the stronger case", pole: "T" },
  },
  {
    id: "jp02",
    prompt: "A deadline is two weeks away. You:",
    a: { text: "Start now and finish early", pole: "J" },
    b: { text: "Let ideas simmer until it gets close", pole: "P" },
  },
  {
    id: "ei03",
    prompt: "Halfway through a long train ride, the person next to you starts chatting. You think:",
    a: { text: "I hope this stays short", pole: "I" },
    b: { text: "Good, some company", pole: "E" },
  },
  {
    id: "sn03",
    prompt: "In a museum, you linger over:",
    a: { text: "How an object was made and used", pole: "S" },
    b: { text: "What it says about the people behind it", pole: "N" },
  },
  {
    id: "tf03",
    prompt: "You have to turn someone down for a role. What stays on your mind?",
    a: { text: "Whether it was the right call", pole: "T" },
    b: { text: "How they took it", pole: "F" },
  },
  {
    id: "jp03",
    prompt: "Your downloads folder is:",
    a: { text: "A pile you can somehow search", pole: "P" },
    b: { text: "Sorted, or regularly emptied", pole: "J" },
  },
  {
    id: "ei04",
    prompt: "You're stuck on a problem. What gets you unstuck?",
    a: { text: "Talking it out loud with someone", pole: "E" },
    b: { text: "Going quiet and thinking it through", pole: "I" },
  },
  {
    id: "sn04",
    prompt: "Which compliment would please you more?",
    a: { text: "\"You see where things are heading.\"", pole: "N" },
    b: { text: "\"You notice everything.\"", pole: "S" },
  },
  {
    id: "tf04",
    prompt: "Which is worse in a leader?",
    a: { text: "Being cold", pole: "F" },
    b: { text: "Being inconsistent", pole: "T" },
  },
  {
    id: "jp04",
    prompt: "Dinner is canceled at the last minute. You feel:",
    a: { text: "Annoyed, because the evening was set", pole: "J" },
    b: { text: "Pleased, because the evening is wide open", pole: "P" },
  },
  {
    id: "ei05",
    prompt: "The last day of a busy three-day festival with friends. You feel:",
    a: { text: "Ready for a day with nobody in it", pole: "I" },
    b: { text: "Sad that it's already over", pole: "E" },
  },
  {
    id: "sn05",
    prompt: "Someone is giving you directions. You want:",
    a: { text: "Street names and distances", pole: "S" },
    b: { text: "A rough sense of the area", pole: "N" },
  },
  {
    id: "tf05",
    prompt: "A rule would treat one person unfairly today. You:",
    a: { text: "Make an exception for them", pole: "F" },
    b: { text: "Apply it, then push to change it", pole: "T" },
  },
  {
    id: "jp05",
    prompt: "At the supermarket, you:",
    a: { text: "Buy what you came for", pole: "J" },
    b: { text: "See what looks good", pole: "P" },
  },
  {
    id: "ei06",
    prompt: "On a video call with ten people, you usually:",
    a: { text: "Unmute and jump in", pole: "E" },
    b: { text: "Share your thoughts in writing afterwards", pole: "I" },
  },
  {
    id: "sn06",
    prompt: "Your mind wanders in a dull meeting. It goes to:",
    a: { text: "Things that could exist but don't yet", pole: "N" },
    b: { text: "Things you need to sort out today", pole: "S" },
  },
  {
    id: "tf06",
    prompt: "You're choosing a charity. You go with:",
    a: { text: "The one that does the most measurable good", pole: "T" },
    b: { text: "The one whose cause moves you", pole: "F" },
  },
  {
    id: "jp06",
    prompt: "It's your first night in a new city. Dinner is:",
    a: { text: "Wherever smells right as you walk past", pole: "P" },
    b: { text: "Booked before you arrived", pole: "J" },
  },
  {
    id: "ei07",
    prompt: "Which workspace would you pick?",
    a: { text: "A room with a door that closes", pole: "I" },
    b: { text: "A shared table with people around", pole: "E" },
  },
  {
    id: "sn07",
    prompt: "Which would you rather take on holiday?",
    a: { text: "A strange world someone made up", pole: "N" },
    b: { text: "A true story, told in detail", pole: "S" },
  },
  {
    id: "tf07",
    prompt: "A friend is upset about a mistake at work. You first:",
    a: { text: "Sit with them for a while", pole: "F" },
    b: { text: "Help them plan the fix", pole: "T" },
  },
  {
    id: "jp07",
    prompt: "You feel best about a decision when it's:",
    a: { text: "Made, so you can move on", pole: "J" },
    b: { text: "Open, in case something better turns up", pole: "P" },
  },
  {
    id: "ei08",
    prompt: "It's your birthday and you decide everything. You choose:",
    a: { text: "A full house", pole: "E" },
    b: { text: "Dinner with two or three favorite people", pole: "I" },
  },
  {
    id: "sn08",
    prompt: "A new gadget arrives. What excites you?",
    a: { text: "What it does well right now", pole: "S" },
    b: { text: "What it might make possible later", pole: "N" },
  },
  {
    id: "tf08",
    prompt: "An argument ends. You'd rather be:",
    a: { text: "Proven right", pole: "T" },
    b: { text: "Still on good terms", pole: "F" },
  },
  {
    id: "jp08",
    prompt: "Your relationship with TV series:",
    a: { text: "Five on the go", pole: "P" },
    b: { text: "One at a time, through to the end", pole: "J" },
  },
  {
    id: "ei09",
    prompt: "New neighbors move in next door. You:",
    a: { text: "Knock and say hello that week", pole: "E" },
    b: { text: "Wait until you bump into them", pole: "I" },
  },
  {
    id: "sn09",
    prompt: "You trust a conclusion more when:",
    a: { text: "It fits a bigger pattern", pole: "N" },
    b: { text: "You've seen it hold up yourself", pole: "S" },
  },
  {
    id: "tf09",
    prompt: "The most useful feedback you've had was:",
    a: { text: "Blunt and specific", pole: "T" },
    b: { text: "Encouraging and considerate", pole: "F" },
  },
  {
    id: "jp09",
    prompt: "Your unread messages:",
    a: { text: "Get answered when the mood strikes", pole: "P" },
    b: { text: "Get cleared down to zero", pole: "J" },
  },
  {
    id: "ei10",
    prompt: "A friend calls without warning. Your instinct is to:",
    a: { text: "Let it ring and text back", pole: "I" },
    b: { text: "Pick up", pole: "E" },
  },
  {
    id: "sn10",
    prompt: "When you tell a story from your day, you:",
    a: { text: "Go through it as it happened", pole: "S" },
    b: { text: "Jump to the point, then to the tangents", pole: "N" },
  },
  {
    id: "tf10",
    prompt: "You're deciding between two apartments. You:",
    a: { text: "Pick the one that felt like home", pole: "F" },
    b: { text: "Compare them point by point", pole: "T" },
  },
  {
    id: "jp10",
    prompt: "A new board game hits the table. You want to:",
    a: { text: "Read the rules first", pole: "J" },
    b: { text: "Start playing and look things up", pole: "P" },
  },
  {
    id: "ei11",
    prompt: "You're picking up a new hobby. You'd rather start by:",
    a: { text: "Joining a class or a club", pole: "E" },
    b: { text: "Working it out alone first", pole: "I" },
  },
  {
    id: "sn11",
    prompt: "Pick a puzzle:",
    a: { text: "A riddle with a twist", pole: "N" },
    b: { text: "A jigsaw with a thousand pieces", pole: "S" },
  },
  {
    id: "tf11",
    prompt: "A film has the whole cinema in tears. You're:",
    a: { text: "Noticing how the scene was built", pole: "T" },
    b: { text: "Crying along with everyone", pole: "F" },
  },
  {
    id: "jp11",
    prompt: "On a Monday morning, you:",
    a: { text: "Already know what the week holds", pole: "J" },
    b: { text: "Find out as it unfolds", pole: "P" },
  },
  {
    id: "ei12",
    prompt: "At a wedding where you only know the couple, you:",
    a: { text: "Find one good conversation and stay there", pole: "I" },
    b: { text: "End up at the loudest table", pole: "E" },
  },
  {
    id: "sn12",
    prompt: "At work, you'd rather be handed:",
    a: { text: "A clear task with a known finish", pole: "S" },
    b: { text: "A vague question nobody has answered", pole: "N" },
  },
  {
    id: "tf12",
    prompt: "What is more likely to change your mind?",
    a: { text: "A better argument", pole: "T" },
    b: { text: "Seeing how it affects people", pole: "F" },
  },
  {
    id: "jp12",
    prompt: "Plans fall apart halfway through a trip. You think:",
    a: { text: "Now it gets interesting", pole: "P" },
    b: { text: "Give me a minute to make a new plan", pole: "J" },
  },
  {
    id: "ei13",
    prompt: "Where do your best ideas tend to show up?",
    a: { text: "In the middle of a lively conversation", pole: "E" },
    b: { text: "On a walk by yourself", pole: "I" },
  },
  {
    id: "sn13",
    prompt: "You look up at a clear night sky. You:",
    a: { text: "Pick out the stars you know", pole: "S" },
    b: { text: "Wonder what else is out there", pole: "N" },
  },
  {
    id: "tf13",
    prompt: "A group project went badly. In the review, you focus on:",
    a: { text: "How everyone is doing after it", pole: "F" },
    b: { text: "What went wrong and why", pole: "T" },
  },
  {
    id: "jp13",
    prompt: "Which gives you the bigger thrill?",
    a: { text: "Finishing something", pole: "J" },
    b: { text: "Starting something", pole: "P" },
  },
];
