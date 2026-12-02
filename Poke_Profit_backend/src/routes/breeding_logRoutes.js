import { Router } from "express";
import {
  getBreedingLogs,
  postBreedingLogs,
  PutBreedingLogs,
  deleteBreedingLogs,
} from "../controllers/breeding_logControllers";

const router = Router();
router.get("/logs", getBreedingLogs);
router.post("/logs", postBreedingLogs);
router.put("/logs/:id", PutBreedingLogs);
router.delete("/logs/:id", deleteBreedingLogs);

export default router;
