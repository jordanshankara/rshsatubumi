import * as ftp from "basic-ftp";

const client = new ftp.Client();
client.ftp.verbose = false;

try {
  await client.access({
    host: "104.152.168.20",
    port: 21,
    user: "rshsa678",
    password: "WuwyyjBmPfCEr99R5JTw",
    secure: false,
  });
  console.log("Connected.");
  await client.uploadFrom("./out/.htaccess", "/public_html/.htaccess");
  console.log(".htaccess uploaded!");
} catch (err) {
  console.error("Error:", err.message);
} finally {
  client.close();
}
