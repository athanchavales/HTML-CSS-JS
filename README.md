# Build your own game

A beginner course in HTML, CSS and JavaScript for Year 9 at Oak Hill School.
Students type real code and build one game, a little more in each lesson.

- 14 lessons of 45 minutes
- Works in a web browser, with nothing to install
- No student names, logins or passwords

## Quick start

1. Open the course and choose **Lesson 1**.
2. Work through the five buttons at the top, from left to right.
3. On **Make**, students read the example and type it into the dark code box.
4. A tick appears when the code is right. “Your page”, next to the code, shows the result.
5. On **Reflect**, tap **Next lesson**.

## What is in the menu

| Page | What it is for |
|---|---|
| Home | The finished game to play, and the way in to each part |
| HTML | Lessons 1 to 5 and their new words |
| CSS | Lessons 6 to 9 and their new words |
| JavaScript | Lessons 10 to 14 and their new words |
| Word wall | Every new word, with its meaning and a code example |
| Teacher guide | Planning, lesson notes, unlocking and progress |
| Help | This guide. It opens over the page, so you keep your place |

## The five parts of a lesson

| Part | Time | What happens |
|---|---|---|
| Spark | 5 min | Compare the page before and after |
| Question | 5 min | Learn how the code works, then tap a quiz answer |
| Make | 25 min | Type three short pieces of code |
| Check | 5 min | See which steps work |
| Reflect | 5 min | Tap a face, then show someone the page |

**Start timer** shows a shrinking bar for the part you are on.

## The lessons

| | Lesson | Language |
|---|---|---|
| 1 | Your first heading | HTML |
| 2 | Add some words | HTML |
| 3 | Add a picture | HTML |
| 4 | Make a list | HTML |
| 5 | Add a button | HTML |
| 6 | Add colour | CSS |
| 7 | Change the letters | CSS |
| 8 | Style the button | CSS |
| 9 | Put it in the middle | CSS |
| 10 | Make the button work | JavaScript |
| 11 | Count the score | JavaScript |
| 12 | Win the game | JavaScript |
| 13 | Make it move | JavaScript |
| 14 | Launch day | JavaScript |

## My view

- **My view**, at the top, changes how the course looks and sounds.
- Text size: normal, big or very big.
- Background: normal, cream, blue, pink, mint or dark.
- More space between words, and a slower reading voice.
- **One thing at a time** shows one card or step. **Show everything** shows the full page.
- Each device remembers its own choices.

## Locked lessons

- Lessons 2 to 14 start locked. Each one opens when the lesson before it has all three ticks.
- Finished lessons stay open, so students can go back to them.
- To open more, go to the Teacher guide and find “Unlock lessons on this device”.
- If a student missed a lesson, unlock the next one, then press “Use a ready-made page”.

## Planning the course

- 14 lessons of 45 minutes. That is 7 weeks at two lessons a week.
- Everyone works on “Type it”.
- Quicker students can choose “Go further”, which adds one new idea each time. They don’t need it to unlock the next lesson.

## Buttons on the code editor

| Button | What it does |
|---|---|
| `<` `>` `"` `{` and others | Types that symbol |
| Undo | Goes back one change |
| Start again | Goes back to the page as it was before this lesson |
| Use a ready-made page | Fills in all the earlier code, for a student who was absent |

Copy and paste are switched off, so students type the code themselves.

## Saving work

- Work saves by itself, in that browser on that device only.
- Each student needs the same device and browser every lesson.
- If two students share a device, they will open each other's code.
- Safari on iPads may delete saved work if the page is not used for about a week, such as over a holiday.
- Take a screenshot of the **Check** page to keep as evidence.
- **Clear all work on this device** is at the bottom of the Teacher guide. Use it only when the course is finished. It cannot be undone.

## Help: when something goes wrong

| Problem | Try this |
|---|---|
| No tick | Press **Show my mistake**. The gold parts are what to fix. Often it is a missing `<`, `/`, `"` or `;` |
| The next lesson is locked | All three steps need a tick. Go back to Make and finish them |
| The picture does not show | Check the name: `rocket.png`, `star.png`, `ship.png` or `planet.png`, in small letters |
| All the text went big | A closing tag is missing its slash. Use `</h1>` |
| A colour does not change | Use the American spelling, `color`. Check the line ends with `;` |
| The button does nothing | Check the button has `id="tap"` and the code ends with `tapButton.onclick = go;` |
| "Something in the JavaScript needs fixing" | Count the brackets. Every `{` needs a `}`. Or press **Undo** |
| "Your page still needs..." | Open the lesson it names, or press **Use a ready-made page** |
| The speaker makes no sound | Turn up the volume and turn off silent mode. If there is no speaker button, that browser has no reading voice |
| The work has gone | Check it is the same device and browser. If it is, press **Use a ready-made page** to carry on |

## Supporting students

- Speaker buttons read the instructions, explanations and new words aloud.
- For students who cannot read yet, match the example with them, letter by letter.
- Give extra time, or unlock the next lesson, if three steps is too much.
- Use “Watch it run” in every lesson to go through the code bit by bit. The Teacher guide has a short activity for each lesson.
- Short of time? In Question, use just the real-life comparison and the code parts.

## The code files

| File | What is in it |
|---|---|
| `index.html` | The pages, the menu and the Help text |
| `css/style.css` | Colours, sizes and layout |
| `js/lessons.js` | The 14 lessons: goals, quizzes, new words and typing steps |
| `js/theory.js` | Explanations, plain English, class activities and “Watch it run” |
| `js/pictures.js` | The rocket, star, ship and planet |
| `js/app.js` | Makes it all work: the editor, checks, locks and saving |

- To change the words in a lesson, edit `js/lessons.js` or `js/theory.js`.
- To change the colours, edit the first lines of `css/style.css`.
- Keep the files in the same folders, or the course will not load.
- Open `index.html` in a browser to run it from a computer. No internet is needed, but the letters look slightly different offline.
- A copy opened from a computer saves work separately from the online course.

## Before the first lesson

- [ ] Share the course so students can open it
- [ ] Open it on a school iPad and type one step
- [ ] Test a speaker button with the volume up
- [ ] Decide which device each student will use
