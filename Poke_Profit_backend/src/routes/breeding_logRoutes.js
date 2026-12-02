import { Router } from "express";
import {
  getBreedingLogs,
  postBreedingLogs,
  PutBreedingLogs,
} from "../controllers/breeding_logControllers";

const router = Router();
router.get("/logs", getBreedingLogs);
router.post("/logs", postBreedingLogs);
router.put("/logs/:id", PutBreedingLogs);
export default router;
