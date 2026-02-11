import express from "express";
import { fetchPolyatomics } from "../controllers/fetchPolyatomics.controller.js";

const router = express.Router();

router.get("/polyatomics/fetch", fetchPolyatomics);

export default router;
