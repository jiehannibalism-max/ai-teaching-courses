import fs from "node:fs";
import { createHash } from "node:crypto";
const manifest = JSON.parse(fs.readFileSync("dist/courses/manifest.json","utf8"));
const hashes = JSON.parse(fs.readFileSync("scripts/media.json","utf8"));
const lessons = [...manifest.courses,...manifest.assistantCourses];
for (const item of lessons.flatMap(item=>[item,...item.attachments])) {
  const hash = createHash("sha256");
  for await (const chunk of fs.createReadStream("dist/media/"+item.file)) hash.update(chunk);
  if (hash.digest("hex") !== hashes[item.file]) throw Error("Invalid file: "+item.file);
  console.log("Verified",item.file);
}
