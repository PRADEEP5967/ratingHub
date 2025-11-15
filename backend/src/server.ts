import app from "./app";
import { env } from "./config";

const port = Number(env.PORT || 4000);
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
