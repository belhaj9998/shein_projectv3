import express from "express";
import cors from "cors";
import { config } from "./config/app.config";
import { loggerMiddleware } from "./middleware/loggerMiddleware";
import shipmentRoute from "./route/shipmentRoute";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(loggerMiddleware);

// Routes
app.use("/shipments", shipmentRoute);

//

app.get("/", (req, res) => {
  res.send("Welcome to shein Management API");
});

const PORT = config.port;


app.listen(Number(PORT), "0.0.0.0", () => {
  console.log(`http://localhost:${PORT}`);
  console.log(`${config.appName} is running on port ${PORT}`);
});
