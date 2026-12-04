# Learning Fieldnotes

A local HTML/CSS tutorial library with **10 tracks, 80 numbered lessons, and 10 project examples**. Each track includes prerequisites, setup, a project structure, code walkthroughs, run instructions, expected results, exercises with solutions, and official documentation links.

## Open the tutorials

Open [`index.html`](index.html) in a browser. The tutorial pages need no installation, build step, network connection, or backend. Each topic also has its own `index.html` and `style.css`.

For browser ES module examples, serve the repository over HTTP. From the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit **http://localhost:8000/**. The JavaScript project is at **http://localhost:8000/javaScript/examples/**. Stop the server with **Ctrl+C**. `python3` is needed only for this optional server and the authoring/check scripts below.

Progress is stored separately for each course in this browser when local storage is available. Search, copy buttons, and progress are optional JavaScript enhancements; all lesson content and navigation remain usable without them. Storage behavior for direct `file:` URLs varies by browser, so use the local HTTP server for consistent progress persistence. The tutorial library loads no external fonts, scripts, or styles.

## Tutorial index

| Track | Tutorial | Main focus | Final project |
| --- | --- | --- | --- |
| JavaScript | [Open](javaScript/index.html) | Values, functions, objects, closures, modules, promises, DOM | Browser study tracker |
| Java | [Open](java/index.html) | Types, control flow, methods, exceptions, classes, collections, modules | CLI study summary |
| SCSS / Sass | [Open](scss/index.html) | Variables, nesting, modules, mixins, functions, forwarding | Responsive learning cards |
| Node.js | [Open](nodeJs/index.html) | Process, ES modules, async work, files, errors, HTTP, tests | Read-only lessons API |
| Express | [Open](expressJs/index.html) | Routing, middleware, validation, routers, errors, CRUD | Modular CRUD API |
| React | [Open](reactJs/index.html) | JSX, props, state, forms, lists, component modules, effects | Component-based study tracker |
| Next.js | [Open](nextJs/index.html) | App Router, layouts, params, server/client boundaries, JSON endpoints | Full-stack study library |
| MongoDB | [Open](mongodb/index.html) | Documents, CRUD, aggregation, indexes, validation | Repeatable catalog report |
| MySQL | [Open](mysql/index.html) | Tables, keys, filters, joins, aggregation, transactions, indexes | Course progress report |
| Spring Boot | [Open](springBoot/index.html) | REST, injection, models, validation, config, error mapping, tests | Layered study service |

Each track is a foundation course, with further topics listed at the end. Follow the numbered lessons in order. Lesson snippets use scratch directories or a scaffold explained in that track; `examples/` contains the independent final project. Start commands beginning with `<topic>/examples` at the repository root. If already in that example directory, skip its `cd` line. Code labels name the file to create or replace; create parent directories as needed.

## Project tools

| Project | Requirements | Run from its `examples/` directory |
| --- | --- | --- |
| JavaScript | Modern browser and local HTTP server | Open `/javaScript/examples/` through the repository server |
| Java | JDK 21+ | `javac -d out src/learning/Topic.java src/learning/Main.java`, then `java -cp out learning.Main` |
| SCSS | Node.js 22.12+ and npm | `npm install`, `npm run build`, then open `index.html` |
| Node.js | Node.js 22+ | `npm test`, then `npm start` (no install needed) |
| Express | Node.js 22+ and npm | `npm install`, then `npm start` |
| React | Node.js 22.12+ and npm | `npm install`, then `npm run dev`; `npm run build` checks production output |
| Next.js | Node.js 22.12+ and npm | `npm install`, then `npm run dev`; `npm run build` checks production output |
| MongoDB | MongoDB server and mongosh | `mongosh "mongodb://127.0.0.1:27017" --file study.js` |
| MySQL | MySQL 8.4+ server and mysql client | `mysql -u YOUR_USER -p < study.sql` |
| Spring Boot | JDK 21+ and Maven 3.9+ | `mvn test`, then `mvn spring-boot:run` |

Stop one practice server before starting another on the same port. Node and Express use port 3000; Next normally uses 3000; Vite prints its Local URL; Spring Boot uses 8080. Runtime projects may need internet access to install dependencies. The pages themselves stay fully local. The MongoDB and MySQL exercises use dedicated tutorial databases. Follow their seed order and use a practice account.

## Edit or regenerate content

```text
index.html                  Course directory
style.css                   Directory stylesheet
assets/tutorial.css         Shared responsive and print styles
assets/tutorial.js          Search, copying, and local course progress
<topic>/course.json          Editable lesson content and project source
<topic>/index.html           Generated tutorial
<topic>/style.css            Shared-style import and topic accent
<topic>/examples/            Generated final-project source and run guide
scripts/build_tutorials.py   Standard-library-only page generator
scripts/check_tutorials.py   Structural, link, and lesson checks
```

Edit a topic’s `course.json`, then rebuild from the repository root:

```sh
python3 scripts/build_tutorials.py
python3 scripts/check_tutorials.py
```

The generator rewrites tutorial pages, topic stylesheets, project run guides, and source files declared by the lessons. Make durable lesson/project changes in `course.json`. Shared presentation changes belong in `assets/`. Project build outputs and installed dependencies are ignored by Git.

## Verification performed

The generated lesson indexes, source files, local links, anchors, and offline asset references pass the repository checker. All Java lessons compile and match their expected output; all SCSS lessons and the card project compile. The Node.js project tests and HTTP checks pass. The Express CRUD and validation smoke checks pass. The React and Next.js production builds pass; Next.js home/detail/API/404 responses also pass HTTP checks. The Spring Boot project compiles and all three service tests pass.

Browser visual checks remain unverified because the Chrome preview helper timed out. MongoDB and MySQL scripts were checked against documentation but were not executed against live database servers in this workspace. JavaScript browser interactions were not browser-tested.
