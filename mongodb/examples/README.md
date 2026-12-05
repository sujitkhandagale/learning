# MongoDB: Project: seed and summarize a learning catalog

The final project targets project_lessons, separate from earlier exercises. replaceOne with upsert produces a known set of tutorial documents when rerun. It replaces matching project documents, so keep this collection dedicated to the tutorial. The report groups the three known IDs, even if unrelated practice documents are present.

## Requirements

Install MongoDB Community Server and mongosh separately, or use an Atlas practice cluster. Examples use mongosh and the dedicated learning_tutorial_mongo database. Never paste practice writes into an existing application database. Lessons 02–07 build on the seeded lessons collection. Intermediate and advanced lessons may require additional dependencies, infrastructure, or configuration; each lab states its prerequisites.

## Run

Commands starting with `mongodb/examples` start at the repository root. If already in this directory, skip that `cd` line.

```text
From the repository root, with the local server running:
mongosh "mongodb://127.0.0.1:27017" --file mongodb/examples/study.js
```

## Expected result

database: total 1, completed 1, minutes 25; javascript: total 2, completed 1, minutes 70.

## Exercise

Add a third category to the source array and verify a new report group appears.

Removing an item from the script does not delete an old stored document. The report limits itself to IDs currently listed in the script.
