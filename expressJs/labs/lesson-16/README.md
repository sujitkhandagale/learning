# Express — lesson 16: Multipart uploads and content validation

Multipart middleware handles file fields separately from JSON bodies. Apply it only to upload routes and set explicit file size and count limits. A declared MIME type and filename are client claims, not proof of content. This lab imports a small JSON array into memory and validates its shape before accepting it.

## Source files

- [server.mjs](server.mjs)

## Environment and run instructions

npm install express@5 multer. Create catalog.json containing [{"title":"Uploads"}], run node server.mjs, then curl -F catalog=@catalog.json http://127.0.0.1:3000/imports.

## Expected result

{"accepted":1}

## Exercise

Reject duplicate titles after parsing without writing partial data.

## Check your approach

Normalize titles, compare a Set size with the array length, and return 400 before beginning any persistence operation.

## Watch for this

For large files, use streaming storage and scanning rather than memoryStorage. Never use a client filename as an unrestricted filesystem path.
