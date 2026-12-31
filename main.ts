const { createReadStream } = require("node:fs");
const { pipeline } = require("node:stream/promises");

// Keep the line state across chunks, even if a doubled quote spans two chunks.
async function* countColumns(chunks) {
  let fields = 1;
  let quoted = false;
  let pendingLine = false;

  for await (const chunk of chunks) {
    let output = "";
    for (const char of chunk) {
      if (char === "\n") {
        output += fields + "\n";
        fields = 1;
        quoted = false;
        pendingLine = false;
        continue;
      }

      pendingLine = true;
      if (char === '"') {
        // A doubled quote toggles twice, leaving the quoted state unchanged.
        quoted = !quoted;
      } else if (char === "," && !quoted) {
        fields++;
      }
    }
    if (output) yield output;
  }

  if (pendingLine) yield fields + "\n";
}

const path = process.argv[2];
const input = path === undefined ? process.stdin : createReadStream(path);
input.setEncoding("utf8");

pipeline(input, countColumns, process.stdout).catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
