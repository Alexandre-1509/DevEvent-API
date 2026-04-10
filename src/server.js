import { app } from "./app.js";
import "./database/index.js";

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`SERVER IS RUNNING....\n PORT: ${PORT}`);
});
