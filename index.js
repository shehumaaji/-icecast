import express from "express";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.post("/api/v1/icecast/source-auth", (req, res) => {
  try {
    console.log("Icecast Auth Request:", req.body);

    const { action, user, pass, mount } = req.body;

    // 2. Validate the source (BUTT client)
    // BUTT usually sends 'source' as the username by default
    if (user === "source_twww" && pass === "5c304f") {
      console.log(`✅ Success: Authorizing ${user} for mount ${mount}`);

      // 3. This header MUST match the 'auth_header' option in your icecast.xml
      res.setHeader("icecast-auth-user", "1");

      // Use writeHead to ensure no other 'bloat' headers get in the way
      res.writeHead(200, { "Content-Type": "text/plain" });
      return res.end("OK");
    } else {
      console.log(`❌ Denied: Invalid credentials for ${user}`);
      res.setHeader("icecast-auth-user", "0");
      res.writeHead(401, { "Content-Type": "text/plain" });
      return res.end("Forbidden");
    }
  } catch (error) {
    console.error("Error in sourceAuth:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.post("/api/v1/icecast/listener_add", (req, res) => {
  // must match auth_header in icecast.xml
  console.log(req.body);
  res.set("icecast-auth-user", "1");
  return res.status(200).send("OK");
});

app.post("/api/v1/icecast/listener_remove", (req, res) => {
  return res.status(200).send("OK");
});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});
