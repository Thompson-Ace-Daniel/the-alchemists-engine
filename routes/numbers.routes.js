import express from "express";
import { fetchNumber } from "../controllers/fetchNumbers.controller.js";

const router = express.Router();

router.get("/numbers/fetch", fetchNumber);

export default router;
