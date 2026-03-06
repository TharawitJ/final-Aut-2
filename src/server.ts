import "dotenv/config"
import express from "express"
import authRouter from "./routes/auth.routes.js"
import userRouter from './routes/user.routes.js'
import docterRouter from './routes/doc.routes.js'
// import healthRecRouter from './routes/user.routes.js'
// import docNoteRouter from './routes/user.routes.js'

const app = express();
app.use(express.json())

const PORT = process.env.PORT || 5000

app.get("/", (req, res) => {
  res.send("api status: running");
});

app.use("/auth",authRouter)
app.use("/users",userRouter)
app.use("/doctors",docterRouter)
// app.use("/health-records",healthRecRouter)
// app.use("/doctor-notes",docNoteRouter)

app.listen(PORT,()=>{console.log(`Server running at PORT:${PORT}`)})