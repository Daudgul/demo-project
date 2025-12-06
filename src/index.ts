import express, { type Request, type Response } from "express";

const app = express();
const PORT = 3000;

app.get("/", (req: Request, res: Response) => {
  res.send("send req");
});

app.listen(PORT, () => {
  console.log(`The Server running at http://localhost:${PORT}`);
});
