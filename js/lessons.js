/* The 14 lessons: goals, quiz questions, new words, typing steps and "Go further" tasks. */
/* ---------- lessons. A step: q = instruction, o = [label, code] choices ---------- */
const h = (o) => ({ tab: "h", ...o }),
  j = (o) => ({ tab: "j", ...o }),
  c = (q, sel, prop, o) => ({ tab: "c", q, css: [sel, prop], o });
const li = ["<ul>\\s*(?:<li>[^<]*</li>\\s*)"];
const L = [
  {
    p: "HTML",
    t: "Your first heading",
    goal: "Make headings with tags.",
    spark: "What is the biggest thing on this page? What does it tell you?",
    quiz: [
      "Which one is a heading?",
      [
        '<b style="font-size:32px">Space Tap</b>',
        '<span style="font-size:15px">Tap the button to play.</span>',
      ],
      0,
      "A heading is big. It tells you the name of the page.",
    ],
    w: [
      ["Tag", "A label that tells the computer what something is.", "<h1>"],
      ["Heading", "The big title on a page.", "<h1>Space Tap</h1>"],
    ],
    watch: "A missing slash in the closing tag. Without it, everything after becomes a heading too.",
    s: [
      h({
        q: "Give your game a name.",
        o: ["Space Tap", "Rocket Rush", "Star Quest"].map((x) => [x, `<h1>${x}</h1>`]),
        re: /<h1>[^<]*<\/h1>/,
      }),
      h({
        q: "Add a smaller heading.",
        o: ["A game by me", "Tap to win", "My first game"].map((x) => [x, `<h2>${x}</h2>`]),
        re: /<h2>[^<]*<\/h2>/,
      }),
      h({
        q: "Add the level.",
        o: ["Level 1", "Easy mode", "Hard mode"].map((x) => [x, `<h3>${x}</h3>`]),
        re: /<h3>[^<]*<\/h3>/,
      }),
    ],
    x: ["Headings go from h1 to h6. Which is smallest? Try it.", "<h6>Tiny heading</h6>"],
  },
  {
    p: "HTML",
    t: "Add some words",
    goal: "Write paragraphs and make words stand out.",
    spark: "What changed? Why might a player need these words?",
    quiz: [
      "Which word stands out?",
      ["Tap fast to <b>&nbsp;win</b>", "Tap fast to win"],
      0,
      "Bold makes a word darker and thicker, so you notice it.",
    ],
    w: [
      ["Paragraph", "A piece of writing on a page.", "<p>Hello</p>"],
      ["Bold", "Thick, dark letters.", "<b>win</b>"],
    ],
    watch: "Tags closed in the wrong order. Close the inside tag first: b, then p.",
    s: [
      h({
        q: "Tell the story of your game.",
        o: ["Help the rocket fly.", "Save the planet.", "Race to the stars."].map((x) => [x, `<p>${x}</p>`]),
        re: /<p>(?:(?!<b>|<i>|<\/p>)[\s\S])*<\/p>/,
      }),
      h({
        q: "Make one word bold.",
        o: ["win", "score", "fly"].map((x) => [x, `<p>Tap fast to <b>${x}</b>.</p>`]),
        re: /<p>(?:(?!<\/p>)[\s\S])*<b>[\s\S]*?<\/p>/,
      }),
      h({
        q: "Make one word slant.",
        o: ["HTML", "code", "me"].map((x) => [x, `<p>Made by <i>${x}</i>.</p>`]),
        re: /<p>(?:(?!<\/p>)[\s\S])*<i>[\s\S]*?<\/p>/,
      }),
    ],
    x: ["Highlight a word, like a highlighter pen.", "<p>This game is <mark>new</mark>.</p>"],
  },
  {
    p: "HTML",
    t: "Add a picture",
    goal: "Put a picture on a page and set its size.",
    spark: "Which page would you want to play? What makes you say that?",
    quiz: [
      "What does the computer need to show a picture?",
      ["The name of the picture", "A secret password"],
      0,
      "You give the picture’s file name, such as rocket.png.",
    ],
    w: [
      ["Image", "A picture on a page.", '<img src="rocket.png">'],
      ["Alt text", "Words that describe a picture for people who can’t see it.", 'alt="A rocket"'],
    ],
    watch: "A missing speech mark, or a file name spelt wrongly. The picture disappears.",
    s: [
      h({
        q: "Pick your picture.",
        where: "Under the big heading.",
        o: ["rocket", "star", "ship", "planet"].map((x) => [x, `<img src="${x}.png">`]),
        re: /<img src="[^"]*"/,
        f: (s) => s.slice(0, -1),
        at: /<\/h1>/,
        ok: /<img[^>]*src="[^"]+\.png"[^>]*>/,
      }),
      h({
        q: "Choose the size.",
        where: "Inside the img tag, before the >",
        o: [
          ["Medium", ' width="150"'],
          ["Small", ' width="80"'],
          ["Big", ' width="220"'],
        ],
        re: /\swidth="[^"]*"/,
        at: /<img[^>]*?(?=>)/,
        sep: "",
      }),
      h({
        q: "Say what the picture shows.",
        where: "Inside the img tag, before the >",
        o: ["A rocket", "A star", "A space ship", "A planet"].map((x) => [x, ` alt="${x}"`]),
        re: /\salt="[^"]*"/,
        at: /<img[^>]*?(?=>)/,
        sep: "",
      }),
    ],
    x: ["Add a second, smaller picture at the bottom.", '<img src="star.png" width="60" alt="A star">'],
  },
  {
    p: "HTML",
    t: "Make a list",
    goal: "Show rules as a list.",
    spark: "Which page tells you how to play?",
    quiz: [
      "Which one is easier to follow?",
      ["• Tap<br>• Score<br>• Win", "Tap and score and win and then stop"],
      0,
      "A list puts each thing on its own line.",
    ],
    w: [
      ["List", "Things written one under another.", "<ul> </ul>"],
      ["List item", "One thing in the list.", "<li>Tap</li>"],
    ],
    watch: "List items typed after the closing ul tag. They must sit between ul and /ul.",
    s: [
      h({
        q: "Start your list with one rule.",
        o: ["Tap the button", "Tap very fast", "Take turns"].map((x) => [x, `<ul>\n  <li>${x}</li>\n</ul>`]),
        re: /<ul>\s*<li>[^<]*<\/li>/,
        f: (s) => s.replace("\n</ul>", ""),
      }),
      h({
        q: "Add rule two.",
        where: "Under rule one.",
        o: ["Get points", "Watch the score", "Do not stop"].map((x) => [x, `<li>${x}</li>`]),
        re: /(<ul>\s*<li>[^<]*<\/li>\s*)<li>[^<]*<\/li>/,
        at: /<ul>\s*<li>[^<]*<\/li>/,
        sep: "\n  ",
      }),
      h({
        q: "Add rule three.",
        where: "Under rule two.",
        o: ["Win the game", "Beat a friend", "Have fun"].map((x) => [x, `<li>${x}</li>`]),
        re: /(<ul>\s*(?:<li>[^<]*<\/li>\s*){2})<li>[^<]*<\/li>/,
        at: /<ul>\s*<li>[^<]*<\/li>\s*<li>[^<]*<\/li>/,
        sep: "\n  ",
      }),
    ],
    x: ["Use ol for a list with numbers.", "<ol>\n  <li>First</li>\n  <li>Second</li>\n</ol>"],
  },
  {
    p: "HTML",
    t: "Add a button",
    goal: "Add a button and give things a name.",
    spark: "Press the button on the new page. What happens? What should happen?",
    quiz: [
      "The button does nothing yet. Why?",
      ["Nobody has told it what to do", "It is broken"],
      0,
      "HTML puts the button there. JavaScript will make it work later.",
    ],
    w: [
      ["Button", "Something you press.", "<button>TAP!</button>"],
      ["ID", "A name tag, so code can find one thing.", 'id="tap"'],
    ],
    watch: "The id must be exactly tap, in small letters. The JavaScript lessons look for that name.",
    s: [
      h({
        q: "Make a button.",
        where: "Under the picture.",
        o: ["TAP!", "GO!", "BOOST!"].map((x) => [x, `<button>${x}</button>`]),
        re: /(<button[^>]*>)[^<]*<\/button>/,
        f: (s) => s.replace("<button>", ""),
        at: /<img[^>]*>/,
      }),
      h({
        q: "Give the button a name tag.",
        where: "Inside the button tag, after the word button.",
        o: [["Add the name", ' id="tap"']],
        re: /(<button[^>]*?)\sid="[^"]*"/,
        at: /<button(?=[^>]*>)/,
        sep: "",
        ok: /<button[^>]*\sid="tap"/,
      }),
      h({
        q: "Add a place for the score.",
        where: "Under the button.",
        o: [["Add the score", '<p id="score">0</p>']],
        re: /<p id="score">[^<]*<\/p>/,
        at: /<\/button>/,
      }),
    ],
    x: ["Add a second button at the bottom.", '<button id="info">Help</button>'],
  },
  {
    p: "CSS",
    t: "Add colour",
    goal: "Change colours with CSS.",
    spark: "The words are the same. What is different? How does each one feel?",
    quiz: [
      "Which one is easier to read?",
      [
        '<span style="background:#191970;color:#fff;padding:8px 14px">Space Tap</span>',
        '<span style="background:#ffe45c;color:#fff;padding:8px 14px">Space Tap</span>',
      ],
      0,
      "Light words on a dark colour stand out. That is called contrast.",
    ],
    w: [
      ["CSS", "Code that changes how a page looks.", "body { }"],
      ["Background", "The colour behind everything.", "background: black;"],
      ["Contrast", "A big difference between two colours.", "color: white;"],
    ],
    watch: "The British spelling. CSS uses the American word: color, with no u.",
    s: [
      c("Pick a background colour.", "body", "background", ["midnightblue", "darkgreen", "indigo", "black"]),
      c("Pick a colour for the words.", "body", "color", ["white", "lightyellow", "lightcyan"]),
      c("Make your title a different colour.", "h1", "color", ["gold", "hotpink", "orange", "aqua"]),
    ],
    x: ["Colours can be codes too. Change the letters and numbers.", "h2 {\n  color: #7fd4f5;\n}", "c"],
  },
  {
    p: "CSS",
    t: "Change the letters",
    goal: "Change the size and style of letters.",
    spark: "Where do your eyes go first on each page?",
    quiz: ["Which size is biggest?", ["20px", "60px", "40px"], 1, "A bigger number means bigger letters."],
    w: [
      ["Font", "A style of letters.", "font-family: Verdana;"],
      ["Pixel (px)", "A tiny dot on the screen. We measure with them.", "font-size: 48px;"],
    ],
    watch: "A space between the number and px. It must be 48px, not 48 px.",
    s: [
      c("Make the title big.", "h1", "font-size", ["48px", "64px", "32px"]),
      c("Pick a style of letters.", "body", "font-family", ["Verdana", "Georgia", "Courier", "Arial"]),
      c("Make the button words bigger.", "button", "font-size", ["28px", "36px", "22px"]),
    ],
    x: ["Put space between the letters of your title.", "h1 {\n  letter-spacing: 4px;\n}", "c"],
  },
  {
    p: "CSS",
    t: "Style the button",
    goal: "Change the colour, space and corners of a box.",
    spark: "Which button would you press? Why?",
    quiz: [
      "Which button is easier to tap?",
      [
        '<span style="background:gold;color:#000;padding:16px 34px;border-radius:20px">TAP!</span>',
        '<span style="background:gold;color:#000;font-size:12px;padding:1px">TAP!</span>',
      ],
      0,
      "More space inside makes a bigger button.",
    ],
    w: [
      ["Padding", "Space inside a box.", "padding: 20px;"],
      ["Border radius", "How round the corners are.", "border-radius: 20px;"],
    ],
    watch: "A missing semicolon at the end of a line. The next line stops working.",
    s: [
      c("Pick a button colour.", "button", "background", ["gold", "tomato", "limegreen", "deepskyblue"]),
      c("Add space inside the button.", "button", "padding", ["20px", "30px", "10px"]),
      c("Make the corners round.", "button", "border-radius", ["20px", "50px", "5px"]),
    ],
    x: ["Add a line around your button.", "button {\n  border: 4px solid white;\n}", "c"],
  },
  {
    p: "CSS",
    t: "Put it in the middle",
    goal: "Line things up and style one thing by its name.",
    spark: "What moved? Which page looks more like a game?",
    quiz: [
      "Which sign means “find the thing with this name”?",
      ["#", "!", "?"],
      0,
      "The hash sign finds an id. #score finds the score.",
    ],
    w: [
      ["Align", "Line things up.", "text-align: center;"],
      ["Selector", "The part that says what to change.", "#score { }"],
    ],
    watch: "The American spelling again: center. Also check for the # in front of score.",
    s: [
      c("Put everything in the middle.", "body", "text-align", ["center", "right", "left"]),
      c("Make the score huge.", "#score", "font-size", ["60px", "90px", "40px"]),
      c("Hide the dots in the list.", "ul", "list-style", ["none", "square", "circle"]),
    ],
    x: ["Make the button change while you press it.", "button:active {\n  background: white;\n}", "c"],
  },
  {
    p: "JavaScript",
    t: "Make the button work",
    goal: "Make something happen when you press.",
    spark: "Press both buttons. What is different?",
    quiz: [
      "When should the message change?",
      ["When I press the button", "All the time"],
      0,
      "Pressing is an event. Code can wait for it.",
    ],
    w: [
      ["JavaScript", "Code that makes a page do things.", "go()"],
      ["Function", "A set of instructions with a name.", "function go() { }"],
      ["Event", "Something that happens, like a press.", "onclick"],
    ],
    watch:
      "The first two lines are ready made. They find the button and the score by id. Leave them in place.",
    pre: {
      j: (s) =>
        s.includes("scoreText")
          ? s
          : '// Ready made: these lines find your button and score\nconst tapButton = document.querySelector("#tap");\nconst scoreText = document.querySelector("#score");\n' +
            s,
    },
    s: [
      j({
        q: "Make a set of instructions called go.",
        o: [["Make go", "function go() {\n}"]],
        re: /function go\(\)\s*\{/,
        f: (s) => s.split("\n")[0],
      }),
      j({
        q: "Choose what it says.",
        where: "Between the { and the }",
        o: ["Blast off!", "Zoom!", "Hello!"].map((x) => [x, `scoreText.textContent = "${x}";`]),
        re: /scoreText\.textContent\s*=\s*[^;]*;/,
        at: /function go\(\)\s*\{/,
        sep: "\n  ",
      }),
      j({
        q: "Join the button to go. Then press your button!",
        where: "At the bottom.",
        o: [["Join them", "tapButton.onclick = go;"]],
        re: /tapButton\.onclick\s*=\s*go;?/,
      }),
    ],
    x: ["Change the button’s colour too. Put this inside go.", 'tapButton.style.background = "hotpink";'],
  },
  {
    p: "JavaScript",
    t: "Count the score",
    goal: "Use a variable to remember a number.",
    spark: "Press ten times. What is the computer remembering?",
    quiz: ["The score is 3. I press once more. What is it now?", ["3", "4", "10"], 1, "3 add 1 makes 4."],
    w: [
      ["Variable", "A box that remembers something.", "let points = 0;"],
      ["Add", "Make the number bigger.", "points + 1"],
    ],
    watch: "let points = 0 typed inside go. The score then goes back to zero on every press.",
    s: [
      j({
        q: "Make a box to remember the points.",
        where: "Under the scoreText line.",
        o: [["Start at 0", "let points = 0;"]],
        re: /let points\s*=\s*\d+;?/,
        at: /const scoreText[^\n]*/,
      }),
      j({
        q: "How many points for one tap?",
        where: "Inside go, at the top.",
        o: [1, 2, 5].map((x) => ["Add " + x, `points = points + ${x};`]),
        re: /points\s*=\s*points\s*\+\s*\d+;?/,
        at: /function go\(\)\s*\{/,
        sep: "\n  ",
      }),
      j({
        q: "Show the points on the page. Then press your button!",
        where: "Change the scoreText line inside go.",
        o: [["Show points", "scoreText.textContent = points;"]],
        re: /scoreText\.textContent\s*=\s*[^;]*;/,
        at: /points\s*=\s*points\s*\+\s*\d+;?/,
        sep: "\n  ",
        ok: /scoreText\.textContent\s*=\s*points\s*;?/,
      }),
    ],
    x: [
      "Put a word before the number. Change your scoreText line to this.",
      'scoreText.textContent = "Points: " + points;',
    ],
  },
  {
    p: "JavaScript",
    t: "Win the game",
    goal: "Use if to make a choice.",
    spark: "Keep pressing. What happens when you get to 10?",
    quiz: [
      "You need 10 points to win. You have 7. Do you win?",
      ["Yes", "Not yet"],
      1,
      "7 is less than 10, so keep tapping.",
    ],
    w: [
      ["If", "Do this only when something is true.", "if (points >= 10)"],
      [">=", "The same as, or more than.", "10 >= 10"],
    ],
    watch: "Missing curly brackets. Count them: every { needs a }.",
    s: [
      j({
        q: "How many points to win?",
        where: "Inside go, under the scoreText line.",
        o: [10, 20, 30].map((x) => [x + " points", `if (points >= ${x}) {\n  }`]),
        re: /if\s*\(points\s*>=\s*\d+\)\s*\{/,
        f: (s) => s.split("\n")[0],
        at: /scoreText\.textContent\s*=\s*[^;]*points[^;]*;/,
        sep: "\n  ",
      }),
      j({
        q: "What does it say when you win?",
        where: "Inside the if.",
        o: ["You win!", "Champion!", "Wow!"].map((x) => [x, `scoreText.textContent = "${x}";`]),
        re: /(if\s*\([^)]*\)\s*\{[^}]*?)scoreText\.textContent\s*=\s*"[^"]*";/,
        at: /if\s*\([^)]*\)\s*\{/,
        sep: "\n    ",
      }),
      j({
        q: "Change the background when you win.",
        where: "Inside the if.",
        o: ["purple", "crimson", "green"].map((x) => [x, `document.body.style.background = "${x}";`]),
        re: /document\.body\.style\.background\s*=\s*"[^"]+";?/,
        at: /if\s*\([^)]*\)\s*\{(?:\s*scoreText[^;]*;)?/,
        sep: "\n    ",
      }),
    ],
    x: [
      "Add a halfway message. Put this inside go, under the scoreText line.",
      'if (points === 5) {\n    scoreText.textContent = "Halfway!";\n  }',
    ],
  },
  {
    p: "JavaScript",
    t: "Make it move",
    goal: "Change a picture with code.",
    spark: "What does the picture do on each press?",
    quiz: [
      "A full turn is 360 degrees. Which is a small turn?",
      ["10 degrees", "360 degrees"],
      0,
      "10 is a little turn. Lots of little turns make a spin.",
    ],
    w: [
      ["Degrees (deg)", "How we measure a turn.", '"10deg"'],
      ["Scale", "How many times bigger or smaller.", "scale = 2"],
    ],
    watch:
      "A new ready-made line finds the picture, and ready-made CSS stops it blocking the button as it grows. If a student brings an old page with no picture, add one first.",
    pre: {
      j: (s) =>
        s.includes("const picture")
          ? s
          : s.replace(
              /const scoreText[^\n]*/,
              (m) => m + '\nconst picture = document.querySelector("img"); // finds your picture',
            ),
      c: (s) =>
        s.includes("pointer-events")
          ? s
          : s.trimEnd() + "\nimg {\n  display: block;\n  margin: 0 auto 30px;\n  pointer-events: none;\n}\n",
    },
    s: [
      j({
        q: "Make the picture spin on each tap.",
        where: "Inside go, under the scoreText line.",
        o: [
          ["Little spin", 10],
          ["Big spin", 45],
          ["Half turn", 180],
        ].map(([a, x]) => [a, `picture.style.rotate = points * ${x} + "deg";`]),
        re: /picture\.style\.rotate\s*=\s*[^;]*;/,
        at: /scoreText\.textContent\s*=\s*[^;]*points[^;]*;/,
        sep: "\n  ",
      }),
      j({
        q: "Make the picture grow on each tap.",
        where: "Inside go, under the spin line.",
        o: [
          ["Grow slowly", 50],
          ["Grow fast", 20],
        ].map(([a, x]) => [a, `picture.style.scale = 1 + points / ${x};`]),
        re: /picture\.style\.scale\s*=\s*[^;]*;/,
        at: /picture\.style\.rotate\s*=\s*[^;]*;/,
        sep: "\n  ",
      }),
      j({
        q: "Change the words on the button.",
        where: "Inside go.",
        o: ["Faster!", "Again!", "More!"].map((x) => [x, `tapButton.textContent = "${x}";`]),
        re: /tapButton\.textContent\s*=\s*[^;]*;/,
        at: /picture\.style\.scale\s*=\s*[^;]*;/,
        sep: "\n  ",
      }),
    ],
    x: ["Make the movement smooth.", "img {\n  transition: 0.3s;\n}", "c"],
  },
  {
    p: "JavaScript",
    t: "Launch day",
    goal: "Finish the game, then test it with a friend.",
    spark: "You won. Now what? What does the game still need?",
    quiz: [
      "How do you find out if your game is good?",
      ["Ask a friend to play it", "Never show anyone"],
      0,
      "Watching someone play shows you what to fix.",
    ],
    w: [
      ["Restart", "Go back to the beginning.", "points = 0;"],
      ["Test", "Try it to see if it works.", "Play it!"],
    ],
    watch: "Let the tester play without help. The maker watches and says one thing to change.",
    s: [
      h({
        q: "Add a Play again button.",
        where: "Under the score.",
        o: ["Play again", "Restart", "One more go"].map((x) => [x, `<button id="again">${x}</button>`]),
        re: /<button id="again">[^<]*<\/button>/,
        at: /<p id="score"[^>]*>[^<]*<\/p>/,
      }),
      j({
        q: "Write the restart instructions.",
        where: "At the bottom.",
        o: [
          [
            "Make restart",
            'function restart() {\n  points = 0;\n  scoreText.textContent = points;\n  document.body.style.background = "";\n}',
          ],
        ],
        re: /function restart\(\)\s*\{[\s\S]*?\n\}/,
      }),
      j({
        q: "Join the button to restart. Then play!",
        where: "At the bottom.",
        o: [["Join them", 'document.querySelector("#again").onclick = restart;']],
        re: /document\.querySelector\("#again"\)\.onclick\s*=\s*restart;?/,
      }),
    ],
    x: [
      "Remix it. Change a colour, the picture and the winning score. Then swap with a friend.",
      "if (points >= 25) {",
    ],
  },
];
