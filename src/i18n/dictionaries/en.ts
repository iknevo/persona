import type { Pole } from "@/lib/test/questions";

/** Each question's text, with the answers keyed by the side they count toward. */
export type QuestionText = { prompt: string } & Partial<Record<Pole, string>>;

type Email = { subject: string; body: string; action: string; note: string };

type Content = {
  emails: Record<"verify" | "existing", Email>;
  privacy: {
    updated: string;
    intro: string;
    sections: { heading: string; body: string[] }[];
    contactHeading: string;
    contactEmail: string;
    contactReply: string;
  };
  traits: Record<Pole, { name: string; description: string }>;
  characters: Record<string, { name: string; blurb: string }>;
  questions: Record<string, QuestionText>;
};

const ui = {
  home: {
    tagline: "Four sides. Sixteen characters. Find out which one you are today.",
    window: "player.info",
    statQuestions: "Questions",
    statSides: "Sides of you",
    statCharacters: "Characters",
    start: "Press start",
    note: "Come back every few months and see how you change. This is for fun and self-reflection, not a clinical or hiring tool.",
  },
  common: {
    loading: "Loading...",
    skip: "Skip to content",
    pole: "{name}",
    privacy: "Privacy policy",
  },
  header: {
    nav: "Main",
    signIn: "Sign in",
    results: "My results",
    menu: "Account menu",
    character: "My character",
    test: "Take the test",
    signOut: "Sign out",
    sound: "Sound effects",
    theme: "Switch between light and dark",
    language: "Language",
  },
  auth: {
    signInTitle: "Sign in",
    signUpTitle: "Create account",
    signInHeading: "Welcome back",
    signUpHeading: "New player",
    signInWindow: "sign.in",
    signUpWindow: "create.account",
    google: "Continue with Google",
    github: "Continue with GitHub",
    or: "or",
    name: "Name",
    email: "Email",
    password: "Password",
    newPassword: "Password (8 characters or more)",
    pending: "One moment...",
    signInButton: "Sign in",
    signUpButton: "Create account",
    toSignUpQuestion: "New here?",
    toSignUp: "Create an account",
    toSignInQuestion: "Already have an account?",
    toSignIn: "Sign in",
    deletedNotice: "Your account is deleted. Sign in within {days} days to restore it.",
    errorGeneric: "That didn't work. Check your connection and try again.",
    errorProvider: "We couldn't sign you in with that account. Try again or use another method.",
    errorCredentials: "Invalid email or password",
    errorEmail: "Invalid email",
    errorShort: "Password too short",
    errorLong: "Password too long",
    errorRate: "Too many requests. Please try again later.",
    erasedNotice: "Your account and everything in it are permanently erased.",
    policyNotice: "By creating an account, you agree to our {policy}.",
    verifyHeading: "Check your email",
    verifyWindow: "new.mail",
    verifyBody: "We sent a link to {email}. Open it within an hour to confirm your address.",
    verifySpam: "Can't find it? Look in your spam folder.",
    verifyResend: "Send it again",
    verifyResent: "Sent. Check your inbox.",
    verifyBack: "Use another email",
    errorLink: "That link no longer works. Sign in and we'll send you a new one.",
  },
  test: {
    title: "Take the test",
    optionA: "A",
    optionB: "B",
    counter: "Question {index} of {total}",
    allAnswered: "All answered",
    progress: "Questions answered",
    back: "Back",
    next: "Next",
    hint: "Press A or B to answer, left arrow to go back",
    readyWindow: "ready.exe",
    readyHeading: "That's all {total}",
    readyBody: "One of {total} characters is waiting. You can still go back and change an answer.",
    finish: "See my character",
    saving: "Saving...",
    saveError: "Your result wasn't saved. Your answers are still here, so please try again.",
    cleared: "Stage clear!",
    revealing: "Revealing your character...",
  },
  result: {
    title: "Your result",
    window: "stats.txt",
    history: "See my history",
    again: "Take it again",
  },
  dashboard: {
    title: "My results",
    emptyHeading: "No results yet",
    emptyBody: "Take the test to meet your first character.",
    greeting: "Hi, {name}",
    current: "Right now you're {type}, {name}.",
    window: "history.graph",
    firstPoint: "This is your starting point. Take the test again in a few months and your changes will show up here.",
    attempts: "All attempts",
    change: "{name} {first} at first, {last} now",
  },
  account: {
    delete: "Delete account",
    dialogTitle: "Delete your account?",
    dialogBody: "You'll be signed out on every device and your results will be hidden. You have {days} days to sign in and restore everything. After that, it's all permanently erased.",
    cancel: "Keep my account",
    deleting: "Deleting...",
    error: "Your account wasn't deleted. Please try again.",
    eraseNow: "Erase everything right away",
    erase: "Erase forever",
    eraseTitle: "Erase this account forever?",
    eraseBody: "Your account, your results and everything else in it will be erased right away. This can't be undone.",
  },
  restore: {
    title: "Restore account",
    heading: "Continue?",
    window: "saved.game",
    body: "You deleted this account on {date}. Your results are still saved until {erased}, then they're permanently erased.",
    action: "Restore my account",
    pending: "Restoring...",
    error: "Your account wasn't restored. Please try again.",
  },
  notFound: {
    heading: "Game over",
    body: "There's nothing at this address.",
    action: "Back to start",
  },
  error: {
    heading: "Something broke",
    body: "This page didn't load. Your saved results are safe.",
    action: "Try again",
  },
};

/** English is the source: the other languages must have the same `ui` keys. */
export type Dictionary = Content & { ui: typeof ui };

export const en: Dictionary = {
  ui,
  emails: {
    verify: {
      subject: "Confirm your email for {site}",
      body: "Confirm your email address to start using your {site} account.",
      action: "Confirm my email",
      note: "This link works for one hour. If you didn't create an account, ignore this email.",
    },
    existing: {
      subject: "You already have a {site} account",
      body: "Someone tried to create a {site} account with this email address, but it already has one. If it was you, sign in instead.",
      action: "Sign in",
      note: "If it wasn't you, ignore this email. Nothing has changed in your account.",
    },
  },
  privacy: {
    updated: "Last updated {date}",
    intro: "{site} is a personality test for fun. This page explains what we store about you, why, and how to have it erased.",
    sections: [
      {
        heading: "What we store",
        body: [
          "Your account: your name, your email address and whether you confirmed it. If you use a password, we store it in a scrambled form that we can't read.",
          "If you sign in with Google or GitHub: your account ID there, the address of your profile picture, and the access tokens they give us. We only use these to sign you in.",
          "Your tests: every answer, your results and when you took each test.",
          "Your sign-ins: your IP address, and the browser and device you used. We also keep IP addresses for about a day to block repeated attempts.",
        ],
      },
      {
        heading: "What stays on your device",
        body: [
          "One cookie keeps you signed in and another remembers your language. Your browser also remembers your theme, your sound setting and any test you haven't finished.",
          "We don't use advertising or tracking cookies.",
        ],
      },
      {
        heading: "Why we use it",
        body: [
          "To sign you in, show your results and how they change, and protect accounts from abuse. We don't sell your data or use it for advertising.",
          "Your result comes from counting your answers. It isn't a medical or psychological assessment, and we don't use it to make decisions about you.",
        ],
      },
      {
        heading: "Who can see it",
        body: [
          "Other players can't see your results. The people who run {site} can access the database when they need to, for example to fix a problem.",
          "Other companies host the app and its database for us. Google delivers our emails, and Google or GitHub is involved if you sign in with them. They may store data in other countries.",
        ],
      },
      {
        heading: "How long we keep it",
        body: [
          "We keep your data until you delete your account. You then have {days} days to restore it. After that, your account, results and sign-in details are permanently erased. You can also choose to erase everything right away.",
          "If you don't sign out, a sign-in record is erased about a week after your last visit.",
          "Backups made by our database host may keep a copy for a short time longer.",
        ],
      },
      {
        heading: "Your choices",
        body: [
          "You can delete your account at any time from the menu under your avatar.",
          "Depending on where you live, you may also have the right to get a copy of your data, correct it, object to how it's used, or complain to a data protection authority.",
        ],
      },
      {
        heading: "If you're under 18",
        body: [
          "Ask a parent or guardian before you create an account.",
        ],
      },
    ],
    contactHeading: "Contact us",
    contactEmail: "To ask about your data, write to {email}.",
    contactReply: "To ask about your data, reply to any email we've sent you.",
  },
  traits: {
    E: {
      name: "Extraverted",
      description: "Recharges around people, thinks out loud, and says yes to company.",
    },
    I: {
      name: "Introverted",
      description: "Recharges alone, thinks before speaking, and prefers a few close people.",
    },
    S: {
      name: "Sensing",
      description: "Trusts what can be seen and tested, and pays attention to the details at hand.",
    },
    N: {
      name: "Intuitive",
      description: "Looks for patterns and meaning, and enjoys what could be as much as what is.",
    },
    T: {
      name: "Thinking",
      description: "Decides by weighing the logic, and values being consistent and direct.",
    },
    F: {
      name: "Feeling",
      description: "Decides by weighing the people involved, and values care and harmony.",
    },
    J: {
      name: "Judging",
      description: "Likes things settled: a plan, a finish line, and a tidy list behind it.",
    },
    P: {
      name: "Perceiving",
      description: "Likes things open: room to improvise, change course, and follow a mood.",
    },
  },
  characters: {
    INTJ: {
      name: "The Wizard",
      blurb:
        "You think several moves ahead and prefer a plan with a reason behind every step. Quiet on the surface, busy underneath.",
    },
    INTP: {
      name: "The Inventor",
      blurb:
        "You take ideas apart to see how they run, then rebuild them slightly differently. A good question can keep you busy for days.",
    },
    ENTJ: {
      name: "The Captain",
      blurb:
        "You see where the ship should go and start assigning jobs. People follow because you make hard calls and stand by them.",
    },
    ENTP: {
      name: "The Jester",
      blurb:
        "You poke at rules to see which ones hold. Debate is a sport, new ideas are the prize, and boredom is the only real enemy.",
    },
    INFJ: {
      name: "The Oracle",
      blurb:
        "You read between the lines and notice what people leave unsaid. You share your vision sparingly, and it tends to stick.",
    },
    INFP: {
      name: "The Bard",
      blurb:
        "You carry a whole world around inside and let parts of it out in stories. What you do has to mean something to you.",
    },
    ENFJ: {
      name: "The Paladin",
      blurb:
        "You bring out the best in a group and feel it when someone is left behind. Your energy goes where people need it.",
    },
    ENFP: {
      name: "The Spark",
      blurb:
        "You light up around new people and new possibilities, usually several at once. Enthusiasm is your way of thinking out loud.",
    },
    ISTJ: {
      name: "The Archivist",
      blurb:
        "You keep your word, your records and your calendar in order. When something has to be right, it ends up on your desk.",
    },
    ISFJ: {
      name: "The Healer",
      blurb:
        "You remember the small things that make people feel looked after. Steady and observant, you would rather help than be thanked.",
    },
    ESTJ: {
      name: "The Marshal",
      blurb:
        "You like clear rules, clear roles and work that gets finished. When things are drifting, you are the one who steps up.",
    },
    ESFJ: {
      name: "The Innkeeper",
      blurb:
        "You know who needs a seat, a snack or a kind word. Bringing people together, and keeping them that way, is your craft.",
    },
    ISTP: {
      name: "The Smith",
      blurb:
        "You understand things by getting your hands on them. Calm when something breaks, because now there is something to fix.",
    },
    ISFP: {
      name: "The Painter",
      blurb:
        "You notice color, texture and mood before most people notice the room. You show what you value rather than announce it.",
    },
    ESTP: {
      name: "The Racer",
      blurb:
        "You act while others are still discussing. You read a situation quickly, take the gap, and work out the details at speed.",
    },
    ESFP: {
      name: "The Rocker",
      blurb:
        "You turn an ordinary evening into something people talk about. Fully in the moment, and generous with the spotlight.",
    },
  },
  questions: {
    ei01: {
      prompt: "A free evening opens up out of nowhere. What sounds best?",
      E: "Messaging people to see who's around",
      I: "Having the place to myself",
    },
    sn01: {
      prompt: "A flat-pack bookshelf arrives. You:",
      S: "Follow the steps in order",
      N: "Glance at the picture and work it out",
    },
    tf01: {
      prompt: "A friend shows you a business plan with a big flaw. You start with:",
      T: "The flaw",
      F: "What you like about it",
    },
    jp01: {
      prompt: "The night before a flight, your suitcase is:",
      J: "Packed and by the door",
      P: "Open on the floor",
    },
    ei02: {
      prompt: "You've just had great news. What's your first move?",
      E: "Call someone right away",
      I: "Enjoy it quietly for a while",
    },
    sn02: {
      prompt: "A friend just saw a film. What do you ask first?",
      S: "What happens in it?",
      N: "What's it really about?",
    },
    tf02: {
      prompt: "Two teammates disagree and look at you. You try to:",
      T: "Work out who has the stronger case",
      F: "Make sure both feel heard",
    },
    jp02: {
      prompt: "A deadline is two weeks away. You:",
      J: "Start now and finish early",
      P: "Let ideas simmer until it gets close",
    },
    ei03: {
      prompt: "Halfway through a long train ride, the person next to you starts chatting. You think:",
      E: "Good, some company",
      I: "I hope this stays short",
    },
    sn03: {
      prompt: "In a museum, you linger over:",
      S: "How an object was made and used",
      N: "What it says about the people behind it",
    },
    tf03: {
      prompt: "You have to turn someone down for a role. What stays on your mind?",
      T: "Whether it was the right call",
      F: "How they took it",
    },
    jp03: {
      prompt: "Your downloads folder is:",
      J: "Sorted, or regularly emptied",
      P: "A pile you can somehow search",
    },
    ei04: {
      prompt: "You're stuck on a problem. What gets you unstuck?",
      E: "Talking it out loud with someone",
      I: "Going quiet and thinking it through",
    },
    sn04: {
      prompt: "Which compliment would please you more?",
      S: "\"You notice everything.\"",
      N: "\"You see where things are heading.\"",
    },
    tf04: {
      prompt: "Which is worse in a leader?",
      T: "Being inconsistent",
      F: "Being cold",
    },
    jp04: {
      prompt: "Dinner is canceled at the last minute. You feel:",
      J: "Annoyed, because the evening was set",
      P: "Pleased, because the evening is wide open",
    },
    ei05: {
      prompt: "The last day of a busy three-day festival with friends. You feel:",
      E: "Sad that it's already over",
      I: "Ready for a day with nobody in it",
    },
    sn05: {
      prompt: "Someone is giving you directions. You want:",
      S: "Street names and distances",
      N: "A rough sense of the area",
    },
    tf05: {
      prompt: "A rule would treat one person unfairly today. You:",
      T: "Apply it, then push to change it",
      F: "Make an exception for them",
    },
    jp05: {
      prompt: "At the supermarket, you:",
      J: "Buy what you came for",
      P: "See what looks good",
    },
    ei06: {
      prompt: "On a video call with ten people, you usually:",
      E: "Unmute and jump in",
      I: "Share your thoughts in writing afterwards",
    },
    sn06: {
      prompt: "Your mind wanders in a dull meeting. It goes to:",
      S: "Things you need to sort out today",
      N: "Things that could exist but don't yet",
    },
    tf06: {
      prompt: "You're choosing a charity. You go with:",
      T: "The one that does the most measurable good",
      F: "The one whose cause moves you",
    },
    jp06: {
      prompt: "It's your first night in a new city. Dinner is:",
      J: "Booked before you arrived",
      P: "Wherever smells right as you walk past",
    },
    ei07: {
      prompt: "Which workspace would you pick?",
      E: "A shared table with people around",
      I: "A room with a door that closes",
    },
    sn07: {
      prompt: "Which would you rather take on holiday?",
      S: "A true story, told in detail",
      N: "A strange world someone made up",
    },
    tf07: {
      prompt: "A friend is upset about a mistake at work. You first:",
      T: "Help them plan the fix",
      F: "Sit with them for a while",
    },
    jp07: {
      prompt: "You feel best about a decision when it's:",
      J: "Made, so you can move on",
      P: "Open, in case something better turns up",
    },
    ei08: {
      prompt: "It's your birthday and you decide everything. You choose:",
      E: "A full house",
      I: "Dinner with two or three favorite people",
    },
    sn08: {
      prompt: "A new gadget arrives. What excites you?",
      S: "What it does well right now",
      N: "What it might make possible later",
    },
    tf08: {
      prompt: "An argument ends. You'd rather be:",
      T: "Proven right",
      F: "Still on good terms",
    },
    jp08: {
      prompt: "Your relationship with TV series:",
      J: "One at a time, through to the end",
      P: "Five on the go",
    },
    ei09: {
      prompt: "New neighbors move in next door. You:",
      E: "Knock and say hello that week",
      I: "Wait until you bump into them",
    },
    sn09: {
      prompt: "You trust a conclusion more when:",
      S: "You've seen it hold up yourself",
      N: "It fits a bigger pattern",
    },
    tf09: {
      prompt: "The most useful feedback you've had was:",
      T: "Blunt and specific",
      F: "Encouraging and considerate",
    },
    jp09: {
      prompt: "Your unread messages:",
      J: "Get cleared down to zero",
      P: "Get answered when the mood strikes",
    },
    ei10: {
      prompt: "A friend calls without warning. Your instinct is to:",
      E: "Pick up",
      I: "Let it ring and text back",
    },
    sn10: {
      prompt: "When you tell a story from your day, you:",
      S: "Go through it as it happened",
      N: "Jump to the point, then to the tangents",
    },
    tf10: {
      prompt: "You're deciding between two apartments. You:",
      T: "Compare them point by point",
      F: "Pick the one that felt like home",
    },
    jp10: {
      prompt: "A new board game hits the table. You want to:",
      J: "Read the rules first",
      P: "Start playing and look things up",
    },
    ei11: {
      prompt: "You're picking up a new hobby. You'd rather start by:",
      E: "Joining a class or a club",
      I: "Working it out alone first",
    },
    sn11: {
      prompt: "Pick a puzzle:",
      S: "A jigsaw with a thousand pieces",
      N: "A riddle with a twist",
    },
    tf11: {
      prompt: "A film has the whole cinema in tears. You're:",
      T: "Noticing how the scene was built",
      F: "Crying along with everyone",
    },
    jp11: {
      prompt: "On a Monday morning, you:",
      J: "Already know what the week holds",
      P: "Find out as it unfolds",
    },
    ei12: {
      prompt: "At a wedding where you only know the couple, you:",
      E: "End up at the loudest table",
      I: "Find one good conversation and stay there",
    },
    sn12: {
      prompt: "At work, you'd rather be handed:",
      S: "A clear task with a known finish",
      N: "A vague question nobody has answered",
    },
    tf12: {
      prompt: "What is more likely to change your mind?",
      T: "A better argument",
      F: "Seeing how it affects people",
    },
    jp12: {
      prompt: "Plans fall apart halfway through a trip. You think:",
      J: "Give me a minute to make a new plan",
      P: "Now it gets interesting",
    },
    ei13: {
      prompt: "Where do your best ideas tend to show up?",
      E: "In the middle of a lively conversation",
      I: "On a walk by yourself",
    },
    sn13: {
      prompt: "You look up at a clear night sky. You:",
      S: "Pick out the stars you know",
      N: "Wonder what else is out there",
    },
    tf13: {
      prompt: "A group project went badly. In the review, you focus on:",
      T: "What went wrong and why",
      F: "How everyone is doing after it",
    },
    jp13: {
      prompt: "Which gives you the bigger thrill?",
      J: "Finishing something",
      P: "Starting something",
    },
  },
};
