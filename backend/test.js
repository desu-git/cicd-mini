const app = require("./server");
const server = app.listen(3001, async () => {
  const res = await fetch("http://localhost:3001/api/hello");
  const body = await res.json();
  server.close();
  if (!body.message.includes("Hello")) {
    console.error("FAIL");
    process.exit(1);
  }
  console.log("PASS");
});
