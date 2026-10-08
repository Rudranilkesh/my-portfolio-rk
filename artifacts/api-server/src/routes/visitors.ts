import { Router, type IRouter } from "express";
import { Counter } from "../lib/mongodb";

const router: IRouter = Router();

/* GET /api/visitors — return current count without incrementing */
router.get("/visitors", async (_req, res) => {
  try {
    const record = await Counter.findOne({ key: "visitors" });
    res.json({ count: record ? record.count : 0 });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch visitor count" });
  }
});

/* POST /api/visitors/hit — increment and return new count */
router.post("/visitors/hit", async (_req, res) => {
  try {
    const record = await Counter.findOneAndUpdate(
      { key: "visitors" },
      { $inc: { count: 1 } },
      { new: true, upsert: true }
    );
    res.json({ count: record.count });
  } catch (error) {
    res.status(500).json({ error: "Failed to increment visitor count" });
  }
});

export default router;
