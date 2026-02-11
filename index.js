import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

import config from "./config/mongodb.js";
import { connectDB } from "./db/connectDB.js";
import elementRouter from "./routes/elements.routes.js";
import numberRouter from "./routes/numbers.routes.js";
import polyatomicsRouter from "./routes/polyatomics.routes.js";
import inputRouter from "./routes/input.routes.js";
import { logger } from "./middleware/logger.js";
import { errorHandler } from "./middleware/errorHandler.js";

const port = config.port;
const database = config.offline_db_url;
connectDB(database);

app.use("/api", elementRouter);
app.use("/api", numberRouter);
app.use("/api", polyatomicsRouter);
app.use("/api", inputRouter);

app.use(logger);
app.use(errorHandler);

app.listen(port, () => console.log(`Server listening on Port ${port}`));
