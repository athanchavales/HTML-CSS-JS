/* What each lesson explains: how it works, code parts, plain English, activities and "Watch it run".
   Words between ** and ** show in bold. */
/* ---------- theory: a = idea, l = like real life, p = code parts, y = why each step works, d = know more ---------- */
const T = [
  {
    a: [
      "A web page is made from tags",
      "Every website you use is made with **HTML**. HTML is a set of labels called **tags**.",
      "A tag tells the computer what something is. The **h1** tag says: this is the main heading.",
      "Most tags come in pairs. One **opens** and one **closes**. Your words go in the middle.",
    ],
    l: "A tag is like the label on a box. The label tells you what is inside.",
    p: [
      ["<h1>", "Opening tag. The heading starts here."],
      ["Space Tap", "Your words. This is what people see."],
      ["</h1>", "Closing tag. The slash means stop."],
    ],
    y: [
      "**h1** is the most important heading. A page usually has just one.",
      "**h2** is the next size down. Use it for a smaller title.",
      "**h3** is smaller again. The bigger the number, the smaller the heading.",
    ],
    d: [
      "HTML stands for **HyperText Markup Language**. “**Markup**” means adding labels to words.",
      "A **browser**, such as Safari or Chrome, reads your HTML from top to bottom and draws the page.",
      "**Screen readers** use headings to help blind people move around a page. That is why we pick a heading for its meaning, not just its size.",
    ],
  },
  {
    a: [
      "Tags can go inside other tags",
      "The **p** tag makes a **paragraph**. The browser puts a gap after each one, so the page is easier to read.",
      "You can put a small tag inside a paragraph to change just one word.",
      "Always close the inside tag first, then the outside tag.",
    ],
    l: "It is like a small box inside a big box. You shut the small box before you shut the big one.",
    p: [
      ["<p>", "Start the paragraph."],
      ["Tap fast to ", "Normal words."],
      ["<b>", "Start bold."],
      ["win", "This word is bold."],
      ["</b>", "Stop bold."],
      ["</p>", "Stop the paragraph."],
    ],
    y: [
      "The **p** tags mark where your sentence starts and stops.",
      "Only the word between **b** and **/b** goes **bold**.",
      "**i** is short for **italic**. Italic letters lean over.",
    ],
    d: [
      "Putting one tag inside another is called **nesting**.",
      "If you press Enter in your code, the page does not change. The browser only starts a new line when a tag tells it to.",
      "There are also tags called **strong** and **em**. They look like bold and italic, but they also tell screen readers that a word matters.",
    ],
  },
  {
    a: [
      "A picture is a separate file",
      "The page does not hold the picture. The **img** tag tells the browser which picture file to fetch.",
      "Extra details inside a tag are called **attributes**. Each one has a name, an equals sign and a value in speech marks.",
      "**img** has no closing tag, because there are no words to go inside it.",
    ],
    l: "It is like ordering food. You say the name (**src**), the size (**width**) and what it is (**alt**).",
    p: [
      ["<img", "Show a picture."],
      [' src="rocket.png"', "Which file to show. **src** is short for source."],
      [' width="150"', "How wide it is, in pixels."],
      [' alt="A rocket"', "Words that describe it."],
      [">", "End of the tag."],
    ],
    y: [
      "The name must match the file exactly, or no picture shows.",
      "You only set the **width**. The browser works out the height, so the picture is not squashed.",
      "Screen readers read the **alt text** out loud. It also shows if the picture does not load.",
    ],
    d: [
      "The letters after the dot tell you the type of file. **png** is good for drawings. **jpg** is good for photos.",
      "Big picture files make a page slow to load.",
      "On a real website you need permission to use someone else’s picture. Your own drawings and photos are the safest choice.",
    ],
  },
  {
    a: [
      "A list needs a box and some items",
      "Lists use two tags together. **ul** makes the list. **li** makes each item in it.",
      "Every **li** must sit between **ul** and **/ul**.",
      "The browser adds the dots for you. You do not type them.",
    ],
    l: "**ul** is the shopping bag. Each **li** is one thing in the bag.",
    p: [
      ["<ul>", "Start the list."],
      ["\n  <li>", "Start one item."],
      ["Tap the button", "The words in the item."],
      ["</li>", "Stop the item."],
      ["\n</ul>", "Stop the list."],
    ],
    y: [
      "This makes the list and puts the first item in it.",
      "Each new rule needs its own **li** tags.",
      "The items show in the same order as your code.",
    ],
    d: [
      "**ul** means **unordered list**. It has dots. **ol** means **ordered list**. It has numbers.",
      "Use **ol** when the order matters, like steps in a recipe.",
      "The spaces before li are called **indenting**. The computer ignores them, but they help people read the code. Website menus are often lists too.",
    ],
  },
  {
    a: [
      "HTML makes the button. JavaScript makes it work.",
      "The **button** tag puts a button on the page. When you press it, nothing happens yet.",
      "Later, your code must find this exact button. So we give it a name tag, called an **id**.",
      "Each id can only be used once on a page.",
    ],
    l: "An id is like a name on a coat peg. It helps you find the right one.",
    p: [
      ["<button", "Make a button."],
      [' id="tap"', "Its name tag is tap."],
      [">", "End of the opening tag."],
      ["TAP!", "The words on the button."],
      ["</button>", "Stop the button."],
    ],
    y: [
      "The words between the tags show on the button.",
      "The name tap is hidden. Players do not see it, but your code can.",
      "The score starts at 0. Its **id** lets JavaScript change it later.",
    ],
    d: [
      "Computers see TAP and tap as different names. Use small letters for every id.",
      "An **id** cannot have a space in it. You could write play-again instead.",
      "A page has three jobs: **HTML** is what is there, **CSS** is how it looks, and **JavaScript** is what it does.",
    ],
  },
  {
    a: [
      "CSS changes how the page looks",
      "**HTML** says what is on the page. **CSS** says how it looks.",
      "A CSS **rule** picks something, then gives it a style.",
      "Each style has a **property**, which is what to change, and a **value**, which is what to change it to.",
    ],
    l: "HTML is the person. CSS is the clothes. You can change the clothes and it is still the same person.",
    p: [
      ["body", "What to change. body is the whole page."],
      [" {", "Start the rule."],
      ["\n  background", "The property: what to change."],
      [":", "A colon goes in the middle."],
      [" midnightblue", "The value: what you want."],
      [";", "A semicolon ends the line."],
      ["\n}", "Stop the rule."],
    ],
    y: [
      "**body** means the whole page, so all of the background changes.",
      "**color** sets the colour of the words. It uses the American spelling, with no u.",
      "**h1** is more exact than **body**, so your title gets its own colour.",
    ],
    d: [
      "CSS stands for **Cascading Style Sheets**. “**Cascading**” means styles flow down, so words inside body get its colour unless you say something else.",
      "CSS knows more than 140 colour names. Codes like #7fd4f5 can make millions more, by mixing red, green and blue.",
      "Strong **contrast** helps everyone read, and most of all people with low vision.",
    ],
  },
  {
    a: [
      "Letters have a size and a style",
      "**font-size** sets how big letters are. **font-family** sets their style.",
      "We measure in pixels. A **pixel** is a very small dot on the screen. We write **px** for short.",
      "Big words get noticed first, so make the most important words the biggest.",
    ],
    l: "Think of a film poster. The title is huge and the small print is tiny.",
    p: [
      ["h1", "Change the main heading."],
      [" {", "Start the rule."],
      ["\n  font-size", "The size of the letters."],
      [":", "A colon goes in the middle."],
      [" 48px", "48 pixels, with no space."],
      [";", "End the line."],
      ["\n}", "Stop the rule."],
    ],
    y: [
      "Your title needs to be the biggest thing on the page.",
      "You put this in **body**, so most of the page uses the same font.",
      "Buttons do not copy the page’s letters. They need their own size.",
    ],
    d: [
      "A font only works if the device has it. Designers often list a spare: font-family: Verdana, sans-serif;",
      "**Sans-serif** fonts, like Verdana, have plain ends. **Serif** fonts, like Georgia, have little feet on the letters.",
      "Good designers use one or two fonts on a page. Too many make it hard to read.",
    ],
  },
  {
    a: [
      "Everything on a page is a box",
      "The browser puts everything in a box, even words. CSS can change the box.",
      "**Padding** is the space inside the box, around the words.",
      "A **border** goes around the edge. **Border radius** makes the corners round.",
    ],
    l: "Think of a parcel. The words are the gift, padding is the bubble wrap, and the border is the cardboard.",
    p: [
      ["button", "Change every button."],
      [" {", "Start the rule."],
      ["\n  padding: 20px;", "Space inside the box."],
      ["\n  border-radius: 20px;", "Round corners."],
      ["\n}", "Stop the rule."],
    ],
    y: [
      "A bright button tells players: press me.",
      "More **padding** makes a bigger button, so it is easier to tap.",
      "A bigger number makes rounder corners.",
    ],
    d: [
      "This idea is called the **box model**. From the inside out it goes: **content**, **padding**, **border**, **margin**.",
      "**Margin** is the space outside the box. It pushes other things away.",
      "Apple tells designers to make buttons at least 44 points tall and wide, so that fingers can hit them.",
    ],
  },
  {
    a: [
      "A selector chooses what to change",
      "The word before the { is called a **selector**.",
      "A **tag name**, like **button**, changes every button on the page.",
      "A **#** and a name, like **#score**, changes only the one thing with that id.",
    ],
    l: "“Everyone, stand up” is like button. “Sam, stand up” is like #score.",
    p: [
      ["#", "Find an id."],
      ["score", "The name to look for."],
      [" {", "Start the rule."],
      ["\n  font-size: 60px;", "The style to give it."],
      ["\n}", "Stop the rule."],
    ],
    y: [
      "Everything inside **body** copies this, so it all moves to the middle.",
      "The **#** means only the score gets big. Your other words stay the same.",
      "Dots look odd in the middle, so we can take them away.",
    ],
    d: [
      "There is a third kind of selector, called a **class**. It starts with a dot, like .card, and you can use it on lots of things.",
      "If two rules disagree, the more exact one wins. An id beats a tag name.",
      "Adding **:active** to a selector means “only while it is being pressed”.",
    ],
  },
  {
    a: [
      "JavaScript waits, then acts",
      "JavaScript gives the page instructions to follow.",
      "A **function** is a set of instructions with a name. It does nothing until something calls it.",
      "Pressing a button is an **event**. We tell the button: when you are pressed, run **go**.",
    ],
    l: "A function is like a recipe. Writing it down does not make the cake. Someone has to follow it.",
    p: [
      ["tapButton", "The button on your page."],
      [".onclick", "When it is pressed."],
      [" =", "Should run."],
      [" go", "The function called go."],
      [";", "End of the instruction."],
    ],
    y: [
      "This makes an empty function. The instructions go between the { and the }.",
      "**textContent** means the words inside something. This changes them.",
      "This joins the press to the function. There are no brackets after go, because we want it to wait.",
    ],
    d: [
      "The two ready-made lines use **querySelector**. It searches the page and finds something by its id, using # just like CSS.",
      "**const** makes a name that always points to the same thing.",
      "**go** with no brackets means “here is the function, use it later”. **go()** with brackets means “run it now”.",
    ],
  },
  {
    a: [
      "A variable remembers something",
      "A computer forgets things unless you tell it to remember. A **variable** is how it remembers.",
      "A variable has a name and a value. Ours is called **points**, and it starts at 0.",
      "Each tap takes the old number, adds 1, and saves the new number.",
    ],
    l: "A variable is like a scoreboard. The name stays the same, but the number changes.",
    p: [
      ["points", "The box to change."],
      [" =", "Put this in the box:"],
      [" points", "the number in it now,"],
      [" + 1", "add 1."],
      [";", "End of the instruction."],
    ],
    y: [
      "**let** makes a new variable. This line goes outside go, so it only runs once.",
      "The right side happens first: the old points add 1. Then the answer is saved.",
      "The computer knows the score, but players cannot see it until you put it on the page.",
    ],
    d: [
      "In maths, = means “is the same as”. In code, one = means “save this”.",
      'Words in speech marks are called **strings**. "5" is a word and 5 is a number, so "5" + 1 makes "51".',
      "Use **let** when the value will change. Use **const** when it will not.",
    ],
  },
  {
    a: [
      "Code can make a choice",
      "Games make choices all the time. Have you won? Have you run out of time?",
      "**if** checks something. The answer is always **true** or **false**.",
      "If it is true, the code inside the { } runs. If it is false, the computer skips it.",
    ],
    l: "If it is raining, take a coat. If it is not raining, you leave the coat at home.",
    p: [
      ["if", "Check something."],
      [" (points", "Look at the score."],
      [" >=", "Is it the same as, or more than"],
      [" 10)", "ten?"],
      [" {", "If yes, do this."],
      ["\n}", "Stop here."],
    ],
    y: [
      "This check happens on every tap, because it is inside go.",
      "This line only runs when you have enough points.",
      "**style** lets JavaScript change how something looks, just like CSS.",
    ],
    d: [
      "**true** and **false** are called **Boolean** values, after a mathematician named George Boole.",
      "Other checks: **>** is more than, **<** is less than, and **===** is exactly the same.",
      "You can add **else** after an if. It says what to do when the answer is false.",
    ],
  },
  {
    a: [
      "Code can change how things look",
      "CSS sets how a picture looks at the start. JavaScript can change it while you play.",
      "We use the points to work out the turn. More points means more turn.",
      "This makes the picture move when the player does something. That is called **feedback**.",
    ],
    l: "It is like a flip book. Lots of small changes look like movement.",
    p: [
      ["picture.style", "How the picture looks."],
      [".rotate", "Its turn."],
      [" =", "Change it to"],
      [" points * 10", "points times 10,"],
      [' + "deg"', "with the word deg on the end."],
      [";", "End of the instruction."],
    ],
    y: [
      "The star ***** means times. With 3 points, 3 times 10 is 30 degrees.",
      "The slash **/** means divide. The picture grows a little bit with each point.",
      "You used **textContent** for the score. It works on buttons too.",
    ],
    d: [
      '**rotate** needs a number and a unit, like "30deg". Joining a number to a word like this is called **concatenation**.',
      "A **scale** of 1 is normal size, 2 is double and 0.5 is half.",
      "Good games give feedback for every action: a movement, a sound or a colour. It tells players that the tap worked.",
    ],
  },
  {
    a: [
      "Test it, fix it, share it",
      "Your game needs a way to start again. **Restart** puts everything back to how it began.",
      "A mistake in code is called a **bug**. Finding and fixing bugs is called **debugging**.",
      "All coders have bugs. Testing helps you find them before your players do.",
    ],
    l: "Restart is like putting the pieces back at the start of a board game.",
    p: [
      ["function restart()", "Make instructions called restart."],
      [" {", "Start."],
      ["\n  points = 0;", "Put the score back to zero."],
      ["\n  scoreText.textContent = points;", "Show the zero."],
      ["\n}", "Stop."],
    ],
    y: [
      "Players need a clear way to have another go.",
      "It resets the number, then the words, then the background colour.",
      "This finds the button by its id and joins it to restart, all in one line.",
    ],
    d: [
      'Look closely after a restart. Is the picture still turned? That is a real bug. You could fix it by adding picture.style.rotate = "0deg"; inside restart.',
      "Coders work in a loop: plan, make, test, improve. Then they do it again.",
      "A good **tester** says what they did, what happened and what they expected.",
    ],
  },
];
/* ---------- every lesson: simpler words, plain English and a step-by-step run ---------- */
Object.assign(T[9], {
  a: [
    "JavaScript makes things happen",
    "**JavaScript** tells the page what to do.",
    "A **function** is a list of jobs with a name. Ours is called **go**.",
    "When you press the button, go does its jobs.",
  ],
  l: "It is like a list of jobs on the fridge. Nothing gets done until someone says “go”.",
  y: [
    "It is empty for now. The jobs go between the { and the }.",
    "**textContent** means the words inside something.",
    "Nothing happens until you write this line. It joins the button to the jobs.",
  ],
});
Object.assign(T[10], {
  a: [
    "A variable remembers a number",
    "A **variable** is a box with a name. Our box is called **points**.",
    "At the start, the box has 0 in it.",
    "Each press adds 1 to the number in the box.",
  ],
  l: "It is like a cup of counters. Each press drops in one more counter.",
  y: [
    "It goes outside go, so it only happens once.",
    "The computer adds first. Then it saves the new number.",
    "The number is hidden in the box until you show it.",
  ],
});
Object.assign(T[11], {
  a: [
    "Code can ask a question",
    "**if** asks a yes or no question.",
    "If the answer is yes, the lines inside the { } run.",
    "If the answer is no, the computer skips them.",
  ],
  y: [
    "**>=** means the same as, or more than.",
    "This only happens when the answer is yes.",
    "It goes inside the if, so it waits until you win.",
  ],
});
Object.assign(T[12], {
  a: [
    "Code can move the picture",
    "Each press changes the picture a little bit.",
    "More points means more turn.",
    "Lots of little turns look like a spin.",
  ],
  y: [
    "The star ***** means times.",
    "The slash **/** means divide.",
    "You used **textContent** for the score. It works on buttons too.",
  ],
});
Object.assign(T[13], {
  a: [
    "Restart puts everything back",
    "**Restart** is a function too. It is a list of jobs.",
    "It puts the points back to 0, shows the 0, and puts the colour back.",
    "Then test your game. A mistake in code is called a **bug**. Fixing it is called **debugging**.",
  ],
  y: [
    "Its name tag is again. Your code uses that name to find it.",
    "It puts three things back: the points, the score and the colour.",
    "It is the same idea as the TAP button.",
  ],
});
/* en = each step in plain English, act = class activity, code + run = [line, caption, what changes, press?] */
const JS = {
  9: {
    en: [
      "Make a list of jobs called go.",
      "Change the score words to “Blast off!”.",
      "When the button is pressed, do go.",
    ],
    act: "One student is the button and one is go. You tap the button’s desk. The button says “go!”. Go stands up and says “Blast off!”. Then ask: what if the button forgets to say go?",
    code: ["function go() {", '  scoreText.textContent = "Blast off!";', "}", "tapButton.onclick = go;"],
    at: { score: "0" },
    run: [
      [3, "The button is ready. It is waiting for a press."],
      [-1, "Press the button.", {}, 1],
      [0, "The press starts go."],
      [1, "go does its job. The words change.", { score: "Blast off!" }],
      [2, "The jobs are done. The button waits again."],
    ],
  },
  10: {
    en: ["Make a box called points. Put 0 in it.", "Points is now points add 1.", "Show points on the page."],
    act: "Put an empty cup on the desk. The cup is the variable. Each time someone says “tap”, drop in one counter. Ask: how many are in the cup now? The cup stays the same. What is inside it changes.",
    code: [
      "let points = 0;",
      "function go() {",
      "  points = points + 1;",
      "  scoreText.textContent = points;",
      "}",
    ],
    at: { score: "0", box: "?" },
    run: [
      [0, "Make a box called points. Put 0 in it.", { box: 0 }],
      [-1, "Press the button.", {}, 1],
      [1, "The press starts go."],
      [2, "Look in the box: 0. Add 1. Now the box has 1.", { box: 1 }],
      [3, "Show the number on the page.", { score: 1 }],
      [-1, "Press it again.", {}, 1],
      [2, "Look in the box: 1. Add 1. Now the box has 2.", { box: 2 }],
      [3, "Show the new number.", { score: 2 }],
      [4, "Finished. The box still remembers 2."],
    ],
  },
  11: {
    en: [
      "If points is 10 or more, do this:",
      "Change the score words to “You win!”.",
      "Change the background to purple.",
    ],
    act: "Stand by the door as the guard. You need 10 counters to come in. A student with 9 counters asks to enter. The class says yes or no. Give them one more counter and ask again.",
    code: [
      "function go() {",
      "  points = points + 1;",
      "  scoreText.textContent = points;",
      "  if (points >= 10) {",
      '    scoreText.textContent = "You win!";',
      '    document.body.style.background = "purple";',
      "  }",
      "}",
    ],
    at: { score: 8, box: 8 },
    run: [
      [-1, "You have 8 points. Press the button.", {}, 1],
      [1, "8 add 1 is 9.", { box: 9 }],
      [2, "Show 9.", { score: 9 }],
      [3, "Is 9 the same as 10, or more? No."],
      [6, "The answer is no, so skip the lines inside."],
      [-1, "Press it again.", {}, 1],
      [1, "9 add 1 is 10.", { box: 10 }],
      [2, "Show 10.", { score: 10 }],
      [3, "Is 10 the same as 10, or more? Yes!"],
      [4, "The answer is yes. Say “You win!”.", { score: "You win!" }],
      [5, "Change the background.", { bg: "purple" }],
    ],
  },
  12: {
    en: [
      "Turn the picture: points times 10 degrees.",
      "Make the picture bigger: 1, add points divided by 50.",
      "Change the button words to “Faster!”.",
    ],
    act: "Everyone who wants to stands up. Each time you clap, they turn a little bit. After a few claps, ask: how did lots of small turns become a big turn?",
    code: [
      "function go() {",
      "  points = points + 1;",
      "  scoreText.textContent = points;",
      '  picture.style.rotate = points * 10 + "deg";',
      "  picture.style.scale = 1 + points / 50;",
      '  tapButton.textContent = "Faster!";',
      "}",
    ],
    at: { score: 2, box: 2, rot: 20, big: 1.04 },
    run: [
      [-1, "You have 2 points. The picture has turned 20 degrees. Press the button.", {}, 1],
      [1, "2 add 1 is 3.", { box: 3 }],
      [2, "Show 3.", { score: 3 }],
      [3, "3 times 10 is 30. Turn to 30 degrees.", { rot: 30 }],
      [4, "Make the picture a tiny bit bigger.", { big: 1.06 }],
      [5, "Change the words on the button.", { btn: "Faster!" }],
      [-1, "Press it again.", {}, 1],
      [1, "3 add 1 is 4.", { box: 4 }],
      [2, "Show 4.", { score: 4 }],
      [3, "4 times 10 is 40. Turn a bit more.", { rot: 40 }],
      [4, "A tiny bit bigger again.", { big: 1.08 }],
    ],
  },
  13: {
    en: [
      "Make a button that says Play again.",
      "Make a list of jobs called restart: points is 0, show it, and put the colour back.",
      "When Play again is pressed, do restart.",
    ],
    act: "Bring back the cup of counters. Someone says “play again”. Tip the counters out. Ask: what else must go back to the start? The score on the page and the colour.",
    code: [
      "function restart() {",
      "  points = 0;",
      "  scoreText.textContent = points;",
      '  document.body.style.background = "";',
      "}",
      'document.querySelector("#again")',
      "  .onclick = restart;",
    ],
    at: { score: "You win!", box: 10, bg: "purple", btn: "Play again" },
    run: [
      [-1, "You won. Press Play again.", {}, 1],
      [0, "The press starts restart."],
      [1, "Put 0 in the box.", { box: 0 }],
      [2, "Show 0 on the page.", { score: 0 }],
      [3, "Put the colour back.", { bg: "" }],
      [4, "Finished. You can play again."],
    ],
  },
};
/* HTML and CSS lessons. A highlight can be a whole line, or [line, 'part of it']. h = page so far, c = styles so far */
[
  [
    "Tags tell the computer what things are",
    "A web page is made with **HTML**. HTML is made of **tags**.",
    "A tag is a label. The **h1** tag says: this is a big heading.",
    "One tag **opens**. One tag **closes**. Your words go in the middle.",
  ],
  [
    "Tags can go inside other tags",
    "The **p** tag makes a **paragraph**. Each one starts on a new line.",
    "You can put a small tag inside it to change one word.",
    "Close the inside tag first.",
  ],
  [
    "You tell the page which picture to show",
    "The **img** tag puts a picture on the page.",
    "Give it the picture’s name, its size and some words about it.",
    "These extra details are called **attributes**.",
  ],
  [
    "A list has things inside it",
    "**ul** makes the list. **li** makes each thing in it.",
    "Every li goes between **ul** and **/ul**.",
    "The dots appear by themselves.",
  ],
  [
    "HTML makes the button",
    "The **button** tag puts a button on the page.",
    "When you press it, nothing happens yet. JavaScript will do that later.",
    "An **id** is a name tag. It helps your code find the button.",
  ],
  [
    "CSS changes how the page looks",
    "**HTML** puts things on the page. **CSS** makes them look good.",
    "A CSS **rule** says two things: what to change, and how it should look.",
    "The changes go between the { and the }.",
  ],
  [
    "Letters have a size and a style",
    "**font-size** makes letters bigger or smaller.",
    "**font-family** changes the style of the letters.",
    "We measure in **pixels**. We write **px** for short.",
  ],
  [
    "Everything on a page is a box",
    "A button is a box with words inside.",
    "**Padding** is the space around the words.",
    "**Border radius** makes the corners round.",
  ],
  [
    "A selector says what to change",
    "The word before the { is called a **selector**.",
    "**button** changes every button on the page.",
    "**#score** changes only the thing named score. The **#** means: find this name.",
  ],
].forEach((a, i) => (T[i].a = a));
T[2].d.push("**img** has no closing tag, because no words go inside it.");
T[3].y[0] = "You only type the words. The dot appears by itself.";
T[4].d.push("Each **id** can only be used once on a page.");
{
  const H1 = "<h1>Space Tap</h1>",
    P1 = "<p>Help the rocket fly.</p>",
    im = (w) => `<h1>Space Tap</h1><img src="rocket.png"${w}>`,
    ul = (...x) => `<ul>${x.map((q) => `<li>${q}</li>`).join("")}</ul>`,
    pg = "<h1>Space Tap</h1><h2>A game by me</h2><p>Tap fast to win.</p>",
    bt = "<h1>Space Tap</h1><button>TAP!</button><p>Tap fast to win.</p>",
    nt = ".b{background:midnightblue;color:white}h1{color:gold}",
    gb = "button{background:gold;padding:20px;border-radius:20px;font-size:28px}",
    bf = "<button>&nbsp;</button>",
    tb = "<button>TAP!</button>",
    fin =
      '<h1>Space Tap</h1><button>TAP!</button><p id="score">0</p>' +
      ul("Tap the button", "Get points", "Win the game");
  Object.assign(JS, {
    0: {
      en: ["Big heading: Space Tap.", "Smaller heading: A game by me.", "Even smaller heading: Level 1."],
      act: "Two students are the tags. One holds up an open hand for “open”. One holds up a fist for “close”. A third student stands between them and says the name of the game. Then the closing tag sits down. Ask: how will the computer know when to stop?",
      t: "h",
      code: ["<h1>Space Tap</h1>", "<h2>A game by me</h2>", "<h3>Level 1</h3>"],
      run: [
        [[0, "<h1>"], "A big heading starts here.", { h: "" }],
        [[0, "Space Tap"], "These words go on the page. They are big.", { h: H1 }],
        [[0, "</h1>"], "Stop. The big heading is finished."],
        [1, "h2 makes a smaller heading.", { h: H1 + "<h2>A game by me</h2>" }],
        [2, "h3 makes an even smaller heading.", { h: H1 + "<h2>A game by me</h2><h3>Level 1</h3>" }],
      ],
    },
    1: {
      en: [
        "New paragraph: Help the rocket fly.",
        "New paragraph. Make the word “win” bold.",
        "New paragraph. Make the word “HTML” slant.",
      ],
      act: "Bring a small box and a bigger box. Put the small box inside the big one. Close the big box first. Ask: can you still close the small one? Open it and try again, small box first.",
      t: "h",
      code: ["<p>Help the rocket fly.</p>", "<p>Tap fast to <b>win</b>.</p>", "<p>Made by <i>HTML</i>.</p>"],
      run: [
        [0, "A paragraph. These words go on the page.", { h: P1 }],
        [
          [1, "<p>Tap fast to "],
          "A new paragraph. It starts on a new line.",
          { h: P1 + "<p>Tap fast to</p>" },
        ],
        [[1, "<b>"], "Start bold."],
        [[1, "win"], "This word is bold.", { h: P1 + "<p>Tap fast to <b>win</b></p>" }],
        [[1, "</b>"], "Stop bold. Close the small tag first."],
        [
          [1, ".</p>"],
          "A full stop. Then the paragraph is finished.",
          { h: P1 + "<p>Tap fast to <b>win</b>.</p>" },
        ],
        [
          2,
          "i makes one word slant.",
          { h: P1 + "<p>Tap fast to <b>win</b>.</p><p>Made by <i>HTML</i>.</p>" },
        ],
      ],
    },
    2: {
      en: ["Show the picture called rocket.png.", "Make it 150 pixels wide.", "Say what it is: a rocket."],
      act: "Put a few objects on a table. Ask a student to fetch one, but say a name that is not there. Nothing comes back. Now say the right name. Then ask them to describe it to someone facing the other way. That is alt text.",
      t: "h",
      code: ["<h1>Space Tap</h1>", '<img src="rocket.png" width="150" alt="A rocket">'],
      run: [
        [0, "The big heading goes on the page.", { h: H1 }],
        [[1, "<img"], "A picture goes here. Which one?"],
        [[1, 'src="rocket.png"'], "Find the picture called rocket.png. There it is!", { h: im("") }],
        [[1, 'width="150"'], "Make it 150 pixels wide. It gets smaller.", { h: im(' width="150"') }],
        [
          [1, 'alt="A rocket"'],
          "Say what it shows. You can’t see this, but a screen reader reads it out loud.",
        ],
      ],
    },
    3: {
      en: [
        "Start a list. The first thing is: Tap the button.",
        "The next thing is: Get points.",
        "The next thing is: Win the game.",
      ],
      act: "Bring a bag and three objects. The bag is ul. Each object is li. Put them in one at a time. Then put one next to the bag. Ask: is this one in the list?",
      t: "h",
      code: [
        "<ul>",
        "  <li>Tap the button</li>",
        "  <li>Get points</li>",
        "  <li>Win the game</li>",
        "</ul>",
      ],
      run: [
        [0, "Start a list. It is empty.", { h: "" }],
        [1, "Put the first thing in. It gets a dot.", { h: ul("Tap the button") }],
        [2, "Put the next thing in. It goes underneath.", { h: ul("Tap the button", "Get points") }],
        [3, "Put the last thing in.", { h: ul("Tap the button", "Get points", "Win the game") }],
        [4, "Stop. The list is finished."],
      ],
    },
    4: {
      en: ["Make a button that says TAP!", "The button’s name is tap.", "Show 0. Its name is score."],
      act: "Draw a big button on the board. Ask a student to press it. Nothing happens. Ask: why not? Then stick a note on it and say: this is its name tag, so our code can find it later.",
      t: "h",
      code: ['<button id="tap">TAP!</button>', '<p id="score">0</p>'],
      run: [
        [[0, "<button"], "Make a button. It has no words yet.", { h: bf }],
        [[0, 'id="tap"'], "Its name tag is tap. You can’t see it on the page."],
        [[0, "TAP!"], "Put words on the button.", { h: tb }],
        [1, "Show the score. Its name tag is score.", { h: tb + "<p>0</p>" }],
        [-1, "Try pressing the button on the page. Nothing happens yet. JavaScript will do that later."],
      ],
    },
    5: {
      en: [
        "On the whole page, make the background midnight blue.",
        "On the whole page, make the words white.",
        "Make the big heading gold.",
      ],
      act: "Pick something and say how it should change. “Chair, move left.” “Everyone, hands up.” Ask each time: what did I pick? What did I change? A CSS rule does the same.",
      t: "c",
      code: ["body {", "  background: midnightblue;", "  color: white;", "}", "h1 {", "  color: gold;", "}"],
      run: [
        [0, "Find the whole page.", { h: pg, c: "" }],
        [
          1,
          "Make the background midnight blue. Now the words are hard to read!",
          { c: ".b{background:midnightblue}" },
        ],
        [2, "Make the words white. That is better.", { c: ".b{background:midnightblue;color:white}" }],
        [3, "That rule is finished."],
        [4, "Now find the big heading."],
        [5, "Make only the heading gold.", { c: nt }],
      ],
    },
    6: {
      en: [
        "Make the big heading size 48.",
        "On the whole page, use Verdana letters.",
        "Make the button words size 28.",
      ],
      act: "Say “Space Tap” in a whisper, then in a normal voice, then a bit louder. Letters have sizes like that too. Ask: which words on the page should be the loudest?",
      t: "c",
      code: [
        "h1 {",
        "  font-size: 48px;",
        "}",
        "body {",
        "  font-family: Verdana;",
        "}",
        "button {",
        "  font-size: 28px;",
        "}",
      ],
      run: [
        [0, "Find the big heading.", { h: bt, c: nt }],
        [1, "Make it size 48. It grows.", { c: nt + "h1{font-size:48px}" }],
        [3, "Now find the whole page."],
        [
          4,
          "Change the style of the letters.",
          { c: nt + "h1{font-size:48px}.b{font-family:Verdana,sans-serif}" },
        ],
        [6, "Now find the button."],
        [
          7,
          "Make the button words size 28.",
          { c: nt + "h1{font-size:48px}.b{font-family:Verdana,sans-serif}button{font-size:28px}" },
        ],
      ],
    },
    7: {
      en: [
        "Make the button gold.",
        "Put 20 pixels of space inside the button.",
        "Make the button’s corners round.",
      ],
      act: "Put an object in a box and pack paper around it. The paper is padding. Now add more paper. Ask: what has to happen to the box? It has to get bigger.",
      t: "c",
      code: ["button {", "  background: gold;", "  padding: 20px;", "  border-radius: 20px;", "}"],
      run: [
        [0, "Find the button.", { h: bt, c: nt + "button{font-size:28px}" }],
        [1, "Make it gold.", { c: nt + "button{font-size:28px;background:gold}" }],
        [
          2,
          "Add space inside. The button gets bigger.",
          { c: nt + "button{font-size:28px;background:gold;padding:20px}" },
        ],
        [3, "Make the corners round.", { c: nt + gb }],
        [4, "The rule is finished."],
      ],
    },
    8: {
      en: ["Put everything in the middle.", "Make the score size 60.", "Hide the dots in the list."],
      act: "Say “Everyone, hands up.” Then say one student’s name and ask only them to put a hand down. Ask: which one was like button? Which one was like #score?",
      t: "c",
      code: [
        "body {",
        "  text-align: center;",
        "}",
        "#score {",
        "  font-size: 60px;",
        "}",
        "ul {",
        "  list-style: none;",
        "}",
      ],
      run: [
        [0, "Find the whole page.", { h: fin, c: nt + gb + "p{margin:10px}" }],
        [1, "Move everything to the middle.", { c: nt + gb + "p{margin:10px}.b{text-align:center}" }],
        [3, "The # means: find the thing named score."],
        [
          4,
          "Make only the score big.",
          { c: nt + gb + "p{margin:10px}.b{text-align:center}#score{font-size:60px}" },
        ],
        [6, "Now find the list."],
        [
          7,
          "Hide the dots.",
          {
            c:
              nt +
              gb +
              "p{margin:10px}.b{text-align:center}#score{font-size:60px}ul{list-style:none;padding:0}",
          },
        ],
      ],
    },
  });
}
