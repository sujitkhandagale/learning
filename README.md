# Learning Fieldnotes

A local HTML/CSS tutorial library with **10 tracks, 240 numbered lessons, 160 new intermediate/advanced modules, and 10 foundation project examples**. Each track includes prerequisites, setup, a project structure, code walkthroughs, run instructions, expected results, exercises with solutions, and official documentation links.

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
| JavaScript | [Open](javaScript/index.html) | Prototypes, generators, async scheduling, workers, binary data, storage, browser security, offline support | Browser study tracker |
| Java | [Open](java/index.html) | Generics, JDBC, streams, virtual threads, concurrency, reflection, records, profiling, packaging | CLI study summary |
| SCSS / Sass | [Open](scss/index.html) | Token APIs, module design, selectors, color spaces, layers, container queries, compiler integration | Responsive learning cards |
| Node.js | [Open](nodeJs/index.html) | Streams, buffers, pools, workers, cryptography, bounded concurrency, exports, shutdown, diagnostics | Read-only lessons API |
| Express | [Open](expressJs/index.html) | Sessions, authentication, authorization, uploads, rate limits, transactions, SSE, contracts, operations | Modular CRUD API |
| React | [Open](reactJs/index.html) | Custom Hooks, reducers, routing, tests, Suspense, transitions, portals, Actions, optimistic UI, hydration | Component-based study tracker |
| Next.js | [Open](nextJs/index.html) | Form Actions, cache tags, metadata, signed sessions, Proxy, streaming, runtimes, testing, deployment | Full-stack study library |
| MongoDB | [Open](mongodb/index.html) | Modeling, lookup/facets, specialized indexes, transactions, consistency, replication, streams, sharding, recovery | Repeatable catalog report |
| MySQL | [Open](mysql/index.html) | CTEs, windows, views, routines, triggers, JSON, query plans, locking, migrations, partitioning, recovery | Course progress report |
| Spring Boot | [Open](springBoot/index.html) | JPA, transactions, Flyway, security, JWT, async work, caching, outbox facts, metrics, integration tests | Layered study service |

Every track now has 24 modules: Foundation (01–08), Intermediate (09–16), and Advanced (17–24). The [complete curriculum index](CURRICULUM.md) lists every module. Follow the numbered lessons in order, or use the stage links to reach advanced material. Lesson snippets use scratch directories or a scaffold explained in that track; `examples/` contains the independent foundation project. New intermediate and advanced source files and run guides live in `labs/lesson-NN/`. Spring Boot also has a complete `advanced/` companion assembling its new lessons. Start commands beginning with `<topic>/examples` at the repository root. If already in that example directory, skip its `cd` line. Code labels name the file to create or replace; create parent directories as needed.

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
<topic>/examples/            Generated foundation-project source and run guide
<topic>/labs/                Intermediate/advanced source files and lab guides
springBoot/advanced/         Integrated JPA/security/migration companion
CURRICULUM.md                Complete module-by-module coverage index
scripts/build_tutorials.py   Standard-library-only page generator
scripts/check_tutorials.py   Structural, link, and lesson checks
```

Edit a topic’s `course.json`, then rebuild from the repository root:

```sh
python3 scripts/build_tutorials.py
python3 scripts/check_tutorials.py
```

The generator rewrites tutorial pages, topic stylesheets, project and lab run guides, the curriculum index, and source files declared by the lessons (including the Spring advanced companion). Make durable lesson/project changes in `course.json`. Shared presentation changes belong in `assets/`. Project build outputs and installed dependencies are ignored by Git.

## Foundation verification (before the advanced expansion)

The generated lesson indexes, source files, local links, anchors, and offline asset references pass the repository checker. All Java lessons compile and match their expected output; all SCSS lessons and the card project compile. The Node.js project tests and HTTP checks pass. The Express CRUD and validation smoke checks pass. The React and Next.js production builds pass; Next.js home/detail/API/404 responses also pass HTTP checks. The Spring Boot project compiles and all three service tests pass.

The browser and database checks initially deferred during foundation work were completed during the verification below.

## Advanced module prerequisites

The new labs state their own dependencies and execution context. Some are runnable standard-library examples, some extend a framework scaffold, and database/operations labs need their stated infrastructure. MongoDB transactions and change streams require a compatible replica set or sharded deployment; topology and role exercises require an authorized disposable admin lab. MySQL operational exercises require suitable practice privileges. These requirements are part of each lesson rather than hidden behind a successful code compilation.

The Spring advanced companion uses Spring Boot 4.0.3, JDK 21, Flyway, JPA, a disposable H2 database, authentication, bounded background work, caching, an outbox fact, and selected Actuator endpoints. Its JWT profile requires a real test issuer. The companion deliberately does not implement external outbox delivery or provision production infrastructure.

## Advanced expansion verification

The expanded library passes its 240-lesson structural/link/source checks. The search/progress checks confirm that Foundation completion data remains valid and that the index can filter Intermediate or Advanced stages. All new JavaScript/JSX and JSON blocks pass syntax parsing. The plain Java labs compile for Java 21; runnable standard-library Java, JavaScript, and Node labs were exercised, including the Java unit-test project. All new SCSS sources compile, and its JavaScript compiler/build checks pass.

Fourteen additional React behavior checks pass, along with the lesson’s component-test example. Advanced Express HTTP checks pass for pagination, conditional caching, CORS, headers, sessions, login, uploads, rate limiting, SSE, proxy handling, and lifecycle behavior; the Supertest and Node HTTP labs also pass. Selected Next.js production builds pass for form Actions, Cache Components, signed-session code, and instrumentation. The integrated Spring advanced companion passes `mvn verify`, including its Flyway/JPA persistence and real HTTP authentication tests, and produces an executable JAR.

Browser verification now passes for the directory and all ten tutorial pages, including local language icons, mobile layout at 375 px, stage navigation, search, and progress persistence across a full page load. The JavaScript foundation tracker passes add/complete and blank-input checks. The IndexedDB/service-worker lab commits its note and loads both its directory URL and explicit index.html with the preview server stopped.

Live checks also pass against isolated MySQL 9.7.2 and MongoDB 8.3.13 practice containers. MySQL checks cover the lesson queries, routines, triggers, JSON, query plans, roles, migrations, partitions, backup/restore, and a real two-connection deadlock. MongoDB checks cover the seed, queries, aggregations, validation, indexes, migrations, geospatial/text queries, replica-set status, driver transactions, causal reads, change streams, and backup/restore. The Node database pool and Express transaction service pass against the real MySQL server, including rollback on a missing lesson.

These checks corrected three runnable examples: MySQL’s same-server restore drill now omits GTID_PURGED state, the Node pool supports a custom port and trusted authentication material, and the service worker maps directory navigation to its cached HTML page.

Remaining infrastructure limits: no multi-node election/failover or sharded MongoDB cluster was exercised; MongoDB role metadata was checked without access-control enforcement. MySQL replication monitoring was run on a standalone server, not a configured replication topology. The declared MySQL 8.4 minimum was not separately runtime-tested. The Spring JWT profile was compiled but needs a real test issuer for authentication verification. Local results do not establish production readiness.
