// ✏️ EDIT EVERYTHING HERE. No other file needs touching.
// PHOTOS: put images in the /photos folder named 1.jpg … 20.jpg (or change src below).
// Missing photos show a cute placeholder automatically, so nothing ever looks broken.
window.CFG = {
  name: "Divya",
  nick: "Deyam",
  tagline: "DIVYA, THE WORLD IS A LITTLE BETTER WITH YOU IN IT.",
  photos: [
    "Your little memories.", "Certified chaos.", "One of your moments.", "Some memories deserve permanent storage.",
    " you idiot, countless memories.", "One of my favorite human.", "Memories u should replay.", "Peak Deyam energy.",
    "Zero thoughts, full smiles.", "The kind of day u'd redo.", "Evidence that you're fun.", "Caught in 4K cuteness.",
    "Core memory unlocked.", "Why are you like this?", "My favorite plot twist.", "Chaos, but make it cute.",
    "Still laughing about this.", "Sister, officially.", "Saved in my heart folder.", "More memories loading…"
 ].concat(Array(16).fill("Another favorite memory 💕")).map((cap, i) => ({ src: `photos/d${i + 3}.jpeg`, cap })),
  stickerMsgs: {
    "🧸": "This teddy hug is from me. Don't reject it. 🧸",
    "❤️": "You're permanently stored in my favorite people folder. ❤️",
    "⭐": "Your future is going to be ridiculously bright.",
    "🌸": "Keep blooming, DEYAM.",
    "🍓": "You're the sweetest thing in my day. Berry sweet.",
    "🐱": "Meow. (Translation: you're stuck with me forever.)",
    "🎂": "Today the world sings for you. Loudly. Off-key.",
    "🎁": "You are the gift. The box is just decoration.",
    "🎀": "Tied to you with a bow. No returns.",
    "💌": "Delivery: one very loved human.",
    "🎈": "Floating to tell you: you're loved.",
    "😊": "That smile is dangerous. Please keep using it.",
    "🦋": "Soft landings and beautiful changes, always.",
    "☁️": "Even cloudy days are better when you're there."
  },
  stickerOrder: ["🧸","❤️","⭐","🌸","🍓","🐱","🎂","🎁","🎀","💌","🎈","😊","🦋","☁️","🧸","🌷","⭐","❤️","🐱","🍓","🎈","🦋","🌸","🎂","😊","☁️","🎀"],
  letters: [
    ["Open When You're Sad", "💧", "Hey Deyam. First, come here, imaginary hug incoming. You're allowed to be sad. You don't have to explain it or fix it today. Just remember sad days end, and I'm a message away. Drink some water, cry if you need to, then come tell me everything. I'll listen, and I'll make it funny later."],
    ["Open When You're Overthinking", "🌀", "Stop. Breathe. Your brain is writing a 400-page novel about something that probably won't happen. Put the pen down. Whatever it is, you've handled harder. And if it does go wrong, we'll deal with it together. Now close your eyes, relax your shoulders, and call me if the thoughts get loud."],
    ["Open When You Need a Hug", "🧸", "Consider this letter a very long hug. Squeeze it. (Yes, the screen. Do it.) You're loved more than you realize, and you never have to carry heavy days alone. Real hug whenever you want it, just say the word."],
    ["Open When You Miss Me", "🌙", "Good, because I miss you too. Distance doesn't change who you are to me. Look at the moon: same one I'm looking at. Text me something stupid right now. I'll reply immediately, with dramatic energy."],
    ["Open When You Feel Alone", "🌼", "You are not alone. Not even a little. Someone out there thinks of you often and is always on your side. Your people are closer than they feel. And I'm one of them, permanently, no subscription required."],
    ["Open When You Forget How Amazing You Are", "👑", "Let me remind you: you're kind, you're funny, you make ordinary days better, and you've got a heart most people don't deserve to meet. If your brain says otherwise, it's lying. I have receipts."],
    ["Open When You Need Motivation", "🚀", "You've survived every hard day so far. That's a 100% record. Take the next small step, then the next. You don't need to be perfect, just keep going. I believe in you, even when you're being dramatic about it."],
    ["Open On Your Birthday", "🎂", "Happy birthday, my Deyam! Another year of you being you, and honestly, that's the best news. I hope today is full of cake, laughter, and people who adore you. I'm so glad you exist. Now go be spoiled. That's an order."]
  ].map(([title, icon, body]) => ({ title, icon, body })),
  reasons: [
    "Because you feel like family.", "Because you make ordinary days memorable.", "Because I can be myself around you.",
    "Because you're someone I genuinely value.", "Because your friendship feels comfortable.", "Because you make me laugh.",
    "Because you deserve good things.", "Because you are my sister without being my sibling.", "Because you're one of my favorite humans.",
    "Because you're simply you.", "Because you listen even when I ramble.", "Because your drama is somehow adorable.",
    "Because you make silence feel comfortable.", "Because you'd show up. I know you would.", "Because your laugh fixes bad days.",
    "Because you remember the tiny things.", "Because you're chaotic in the best way.", "Because you never judge my nonsense.",
    "Because you make me feel at home.", "Because there's only one Deyam, and she's mine."
  ],
  awards: [
    ["World's Best DEYAM", "🏆", "Won unanimously. The only judge is me, and I'm very biased."],
    ["Professional Drama Queen", "👑", "Gold medal in turning small things into series finales."],
    ["CEO of Randomness", "🎲", "Quarterly profits: 100% pure nonsense."],
    ["Certified Cute Idiot", "🧠", "Said with love. Accepted with a dramatic gasp."],
    ["Overthinking World Champion", "🥇", "Has thought about this award for 6 hours already."],
    ["Best Laugh Award", "😂", "Scientifically proven to be contagious."],
    ["Most Precious Human", "💎", "Handle with care. Do not drop. Priceless."],
    ["Lifetime Membership: Favorite People Club", "🎟️", "Membership is exclusive. Population: very few. You're in."],
    ["Certified Partner in Chaos", "🌪️", "Together we've ruined perfectly peaceful days."],
    ["World's Most Unreplaceable Friend", "🌟", "Tried finding a replacement. Search returned zero results."]
  ].map(([title, icon, desc]) => ({ title, icon, desc })),
  wishes: [
    "I hope happiness finds you in the most unexpected places.", "I hope you achieve the things you don't even dare to say out loud.",
    "I hope you never settle for less than the love and respect you deserve.", "I hope you have a peaceful mind and a happy heart.",
    "I hope you always have reasons to smile.", "I hope life surprises you in the most beautiful ways.",
    "I hope you never stop believing in yourself.", "I hope your bad days are short and your good days are loud.",
    "I hope you always have people who feel like home.", "I hope your dreams find you before you finish chasing them.",
    "I hope you laugh until your stomach hurts this year.", "I hope you're kinder to yourself than you've ever been.",
    "I hope success shows up and brings snacks.", "I hope every goodbye this year leads to a better hello.",
    "I hope you always remember how much you matter. 💕", "I hope this year is gentle, bright, and entirely yours."
  ],
  quiz: [
    { q: "What is Deyam's reaction when food arrives?", o: ["Calm and dignified", "Instant happiness, zero conversation", "Takes 40 photos first"], a: 1, r: ["Correct. Food is priority. 🍕", "Wrong! Nobody speaks until the food is gone."] },
    { q: "Deyam says 'I'm fine'. What does it mean?", o: ["She's fine", "Ask again in 5 minutes", "Run"], a: 1, r: ["Wise. You know the chaos. 🔍", "Ah, rookie. It's never that simple."] },
    { q: "How long does Deyam take to get ready?", o: ["10 minutes", "Define 'ready'", "Is it tomorrow yet?"], a: 1, r: ["Exactly! 'Ready' is a moving target. ⏰", "Nope. Time is a social construct here."] },
    { q: "Who is the bigger overthinker?", o: ["Me", "Deyam", "Both, competing"], a: 2, r: ["Correct! A mental Olympics. 🏅", "Close, but we are BOTH in the final."] },
    { q: "Deyam's favorite hobby is...", o: ["Being dramatic", "Being cute", "Both, professionally"], a: 2, r: ["Yes! She's a full-time professional. 🎭", "Half right. She does both, daily."] },
    { q: "What happens when we laugh together?", o: ["We can't stop", "Strangers stare", "Both, every time"], a: 2, r: ["Correct! Public embarrassment: unlocked. 😂", "Partly. The stares are included too."] },
    { q: "Deyam's superpower is...", o: ["Making me smile", "Making me worry", "Both, somehow"], a: 0, r: ["Correct! Superpower active. ✨", "Plot twist: it's the smiling one. 💖"] },
    { q: "How long will we be friends?", o: ["Forever", "Forever and a day", "No refunds, so forever"], a: 0, r: ["Correct! Forever. 💞", "All options are right. You're stuck with me. 🔒"] }
  ],
  results: [
    [0, "Friendship Trainee 🌱", "Needs more chaos exposure. Start by calling me."],
    [4, "Chaos Apprentice 🎀", "Solid knowledge! Some more drama needed."],
    [7, "Deyam Expert 🏅", "You actually know us. Terrifying and adorable."]
  ],
  sister: [
    "I don't really say this out loud, so I'm writing it here.",
    "You started out as my friend, and somewhere along the way you became family. Not the kind you're born into, the kind you choose and keep choosing.",
    "You're the person I can be completely myself with, with no performance and no filter. You make normal days feel worth remembering and hard days feel lighter.",
    "I'm proud to call you my sister. Even without the same blood, you're mine."
  ],
  cakeWish: "May this year be the softest, happiest, most you year yet. 🎂",
  finalLetter: [
    "Dear Divya, my Deyam,",
    "I wanted to give you something that wasn't just a message. So I made this. Every corner of it is for you.",
    "I'm so grateful to have you in my life. You've become someone I trust, laugh with, and value deeply. In my heart, you're my sister, simply because that's what you are to me.",
    "You're special in ways you probably don't see. I wish you happiness, success, peace, laughter, and all the love you give others, coming back to you tenfold.",
    "And I really hope you always remember how valuable you are, even on the days you forget.",
    "Thank you for being you."
  ],
  eggs: {
    star: "⭐ You found the secret star! Bonus wish: may your WiFi always be strong and your snacks never run out.",
    teddy: "🧸 Secret teddy says: 'Divya reading this smiling = mission accomplished.'",
    heart: "💌 Secret letter: If nobody has told you today, you're doing great. I'm proud of you.",
    title: "🎀 You clicked Deyam three times. Dramatic entrance achieved.",
    button: "🎉 Secret wish unlocked: unlimited cake and zero homework, forever."
  }
};
