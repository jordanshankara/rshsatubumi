import * as ftp from "basic-ftp";
import { readdirSync, statSync } from "fs";
import { join, relative } from "path";

const LOCAL_DIR = "./out";
const REMOTE_DIR = "/public_html";
const FTP_CONFIG = {
  host: "104.152.168.20",
  port: 21,
  user: "rshsa678",
  password: "WuwyyjBmPfCEr99R5JTw",
  secure: false,
};

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function collectFiles(localPath, remotePath, files = []) {
  for (const entry of readdirSync(localPath)) {
    const localEntry = join(localPath, entry);
    const remoteEntry = `${remotePath}/${entry}`;
    if (statSync(localEntry).isDirectory()) {
      await collectFiles(localEntry, remoteEntry, files);
    } else {
      files.push({ local: localEntry, remote: remoteEntry });
    }
  }
  return files;
}

let client = new ftp.Client(60000);
client.ftp.verbose = false;

async function connect() {
  client.close();
  client = new ftp.Client(60000);
  client.ftp.verbose = false;
  await client.access(FTP_CONFIG);
}

await connect();
console.log("Connected.");

const files = await collectFiles(LOCAL_DIR, REMOTE_DIR);
console.log(`Uploading ${files.length} files...`);

let i = 0;
for (const file of files) {
  i++;
  const label = relative(LOCAL_DIR, file.local);
  process.stdout.write(`[${i}/${files.length}] ${label} ... `);
  let uploaded = false;
  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
      const dir = file.remote.substring(0, file.remote.lastIndexOf("/"));
      try { await client.ensureDir(dir); } catch {}
      await client.uploadFrom(file.local, file.remote);
      console.log("done");
      uploaded = true;
      break;
    } catch (err) {
      process.stdout.write(` [reconnect ${attempt}]`);
      await sleep(2000 * attempt);
      try { await connect(); } catch {}
    }
  }
  if (!uploaded) console.log(" FAILED");
}

client.close();
console.log("\nDeployment complete!");
