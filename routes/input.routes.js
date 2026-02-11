import express from "express";
import { calculateElements } from "../controllers/elementLogicHandler.controller.js";

const router = express.Router();

router.post("/input", calculateElements);

export default router;
