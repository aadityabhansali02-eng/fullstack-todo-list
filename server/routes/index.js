import express from "express"
import { getAllListItems, insertAListItem, deleteAListItem } from "../controllers/index.js";

const router = express.Router();

router.get("/", getAllListItems)

router.post("/insert", insertAListItem)

router.delete("/delete/:id", deleteAListItem)

export default router