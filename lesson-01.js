"use strict";

/*PS C:\Users\Anand\Documents\startupistan-practice> git clone https://github.com/Leon-Arno/JS-Exercises.git
Cloning into 'JS-Exercises'...
remote: Enumerating objects: 13, done.
remote: Counting objects: 100% (13/13), done.
remote: Compressing objects: 100% (13/13), done.
remote: Total 13 (delta 0), reused 13 (delta 0), pack-reused 0 (from 0)
Receiving objects: 100% (13/13), 14.38 KiB | 1.60 MiB/s, done.
PS C:\Users\Anand\Documents\startupistan-practice> cd JS-Exercises
PS C:\Users\Anand\Documents\startupistan-practice\JS-Exercises> Remove-Item -Recurse -Force .git
>>
PS C:\Users\Anand\Documents\startupistan-practice\JS-Exercises> git init
Initialized empty Git repository in C:/Users/Anand/Documents/startupistan-practice/JS-Exercises/.git/
PS C:\Users\Anand\Documents\startupistan-practice\JS-Exercises> git remote add origin https://github.com/anandkajla257/javascript-exercises.git
PS C:\Users\Anand\Documents\startupistan-practice\JS-Exercises> git add .
PS C:\Users\Anand\Documents\startupistan-practice\JS-Exercises> git commit -m "Initial Commit for Javascript exercises"
[main (root-commit) cca482b] Initial Commit for Javascript exercises
 11 files changed, 712 insertions(+)
 create mode 100644 README.md
 create mode 100644 lesson-01.js
 create mode 100644 lesson-02.js
 create mode 100644 lesson-03.js
 create mode 100644 lesson-04.js
 create mode 100644 lesson-05.js
 create mode 100644 lesson-06.js
 create mode 100644 lesson-07.js
 create mode 100644 lesson-08.js
 create mode 100644 lesson-09.html
 create mode 100644 lesson-09.js
PS C:\Users\Anand\Documents\startupistan-practice\JS-Exercises> git branch -M main
PS C:\Users\Anand\Documents\startupistan-practice\JS-Exercises> git push -u origin
fatal: The current branch main has no upstream branch.
To push the current branch and set the remote as upstream, use

    git push --set-upstream origin main

To have this happen automatically for branches without a tracking
upstream, see 'push.autoSetupRemote' in 'git help config'.

PS C:\Users\Anand\Documents\startupistan-practice\JS-Exercises> git push -u origin main
info: please complete authentication in your browser...
remote: Repository not found.
fatal: repository 'https://github.com/anandkajla257/javascript-exercises.git/' not found
PS C:\Users\Anand\Documents\startupistan-practice\JS-Exercises> git status
On branch main
nothing to commit, working tree clean
PS C:\Users\Anand\Documents\startupistan-practice\JS-Exercises> git switch -c lesson-01-exercise
Switched to a new branch 'lesson-01-exercise'
PS C:\Users\Anand\Documents\startupistan-practice\JS-Exercises> git status
On branch lesson-01-exercise
nothing to commit, working tree clean/ Lesson 01 exercise: Running JavaScript three ways
// Clone the exercise repository for this course, https://github.com/Leon-Arno/JS-Exercises, to
// your computer.
// Make the copy your own. Inside the cloned folder, delete the `.git` folder to remove the
// connection to the original repository: run `rm -rf .git` on macOS and Linux, or `Remove-Item
// -Recurse -Force .git` in PowerShell on Windows.
// Run `git init` in the folder, create a new empty repository named `javascript-exercises` on
// your own GitHub account, connect it as the remote, and push. This is the same publishing
// flow you performed in the Git course.
// Create a branch named `lesson-01-exercise` and switch to it, then open `lesson-01.js`. The
// questions are already inside as comments; work through them in order, writing your answers
// directly beneath each one.

// TODO: Part one.
// PS C:\Users\Anand\Documents\startupistan-practice\JS-Exercises> node lesson-01.js
9
>
> 3-2
1
> 5*3
15
> 9/2
4.5
> 2^6
4
> .exit
//Start the Node REPL and evaluate at least four arithmetic expressions of your own, using
// more than one operator across them. Copy the complete session transcript and paste it into
// `lesson-01.js` as a comment block where the question asks for it.*/

// TODO: Part two.
// Write a `console.log` line in `lesson-01.js` that prints a greeting, save the file
console.log("Hello JavaScript");
// deliberately, and run it with `node lesson-01.js`.

// TODO: Part three.
// Change the greeting text, run the file again without saving, and observe that the output has
// not changed. Save and run once more, then describe in a one-sentence comment what happened
// and why.
console.log("Hello JavaScript in the exercise");
// So I ran without saving, the node.js executed the last saved command with the previous greeting//
//the new console.log greeting was not updated because I intentionally did not save it after typing//
// Once I saved the file and executed again, the new greeting was displayed//
/*PS C:\Users\Anand\Documents\startupistan-practice\JS-Exercises> node lesson-01.js
Hello JavaScript
PS C:\Users\Anand\Documents\startupistan-practice\JS-Exercises> node lesson-01.js
Hello JavaScript
Hello JavaScript in the exercise
PS C:\Users\Anand\Documents\startupistan-practice\JS-Exercises>*/

// TODO: Part four.
// Run your greeting line in the Chrome DevTools Console. In a comment, record one way the
// experience matched Node and one way it differed.
// --- So I opened the Chrome DevTools console and typed this console.log command and the result was instant//
// --- NO hassle of going to PowerShell and then concerned repository,and then executing node.js-- Devtools gives direct from console with the instant output visible//

// TODO: Part five.
// From a folder that does not contain the file, deliberately run `node lesson-01.js` so that
// the terminal reports it cannot find the file. Paste that error transcript as a comment, then
// explain in one sentence how you resolved it.
// The following was the error shown when executing from one directory below the exact repository//
/*PS C:\Users\Anand\Documents\startupistan-practice> node lesson-01.js
node:internal/modules/cjs/loader:1520
  throw err;
  ^

Error: Cannot find module 'C:\Users\Anand\Documents\startupistan-practice\lesson-01.js'
    at Module._resolveFilename (node:internal/modules/cjs/loader:1517:15)
    at wrapResolveFilename (node:internal/modules/cjs/loader:1071:27)
    at defaultResolveImplForCJSLoading (node:internal/modules/cjs/loader:1095:10)
    at resolveForCJSWithHooks (node:internal/modules/cjs/loader:1122:12)
    at Module._load (node:internal/modules/cjs/loader:1294:5)
    at wrapModuleLoad (node:internal/modules/cjs/loader:255:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
    at node:internal/main/run_main_module:33:47 {
  code: 'MODULE_NOT_FOUND',
  requireStack: []
}

Node.js v24.18.0?*/
/*
PS C:\Users\Anand\Documents\startupistan-practice> cd JS-exercises
PS C:\Users\Anand\Documents\startupistan-practice\JS-exercises> node lesson-01.js
Hello JavaScript
Hello JavaScript in the exercise
PS C:\Users\Anand\Documents\startupistan-practice\JS-exercises>*/

// TODO: Save the file, commit your work with a clear message, push the branch, and open a pull
// request into your main branch.
// TODO: Submit the link to the pull request for review.
