# Team 8721 robotics courses

[Browse the course directory](COURSES.md) · [Learn on the student site](https://roboticsmit.org/learn)

Start with **Meet the robot**. Find the battery, wheels and controller. Then choose a skill path or try a simulation. You can practice without an account. The practice app keeps answers in memory and clears them when you switch topics or reload.

## Run the practice app

Install Node.js 22 or later. From this folder run the following commands.

    npm ci
    npm test
    npm run build

Open **index.html** in your browser. All eight FRC chapters, their questions and five SystemCore simulations run locally after the build. The simulations never operate a real robot. Links to lessons and 3D demos open the online site.

## Adapt a lesson

1. Find the source file in [COURSES.md](COURSES.md). Training and technical lessons use Markdown. SystemCore uses MDX with custom components.
2. Edit the lesson in your own copy. The site uses relative routes and paths starting at https://roboticsmit.org. Use the course directory for working web links. Screenshots, vendor models and the Python runtime stay on the student site.
3. For a practice question, edit data/robotics-guide.json. The first answer has index 0. Run the tests and build again. Check the answer on a phone.

The terminal, Python worker and dashboard simulation model are included as source for integration. The standalone app runs the five simulation exercises without these extras. [Try the hosted terminal](https://roboticsmit.org/docs/systemcore/simulation-center/terminal-basics).

## Reuse and credit

- Software uses the [MIT License](LICENSE). Keep the [SystemCore code notice](public/systemcore-media/LICENSE-CODE) with its code.
- Original Team 8721 lessons and FRC guide text use [CC BY 4.0](LICENSE-CONTENT.md). Credit Team 8721 contributors, link to the license and describe changes. This edition uses team attribution and plain review lists.
- SystemCore Learning Lab lessons and course structure use [CC BY-NC 4.0](public/systemcore-media/license.txt). Credit Juan Carlos Nevarez / Gh0stlyKn1ght and SystemCore Learning Lab. Reuse is noncommercial.
- Keep individual source notices, including WPILib credits. Third-party assets and marks retain their own terms.

Please keep student names, meeting details, private network settings and credentials out of examples and contributions.
