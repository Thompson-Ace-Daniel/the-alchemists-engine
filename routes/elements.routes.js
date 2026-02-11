import express from "express";
import { fetchElement } from "../controllers/fetchElements.controller.js";

const router = express.Router();

router.get("/elements/fetch", fetchElement);

export default router;
