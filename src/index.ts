import app from "./app.js";
import { dbConnection } from "./config/db.js";
import { verifySmtpConnection } from "./services/email.service.js";

const PORT = 3000;
console.log("PORT:", PORT);
app.get('/health-check', (req, res) => {
    res.send(`server is running fine on port ${PORT}.`)
})


app.all("/{*splat}", (req, res) => {
    res.status(404).json({
        message: "Route not found"
    })
})

app.listen(PORT, async () => {
    await dbConnection();
    verifySmtpConnection().catch(() =>
        console.warn("SMTP is not available. Email features may not work.")
    );
    console.log(`Server running on port http://localhost:${PORT}`)
})
