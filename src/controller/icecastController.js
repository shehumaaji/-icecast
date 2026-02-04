export class IcecastController {
  async sourceAuth(req, res) {
    try {
      console.log("Icecast Auth Request:", req.body);

      const { action, user, pass, mount } = req.body;

      // 2. Validate the source (BUTT client)
      // BUTT usually sends 'source' as the username by default
      if (user === "source" && pass === "your_password_here") {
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
  }
}
