import { Router, type IRouter } from "express";
import { PortfolioLike } from "../lib/mongodb";

const router: IRouter = Router();
const isVisitorId = (value: unknown): value is string => typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);

router.get("/likes", async (req, res) => {
  const visitorId = req.query.visitorId;
  if (!isVisitorId(visitorId)) { res.status(400).json({ error: "Invalid visitor ID" }); return; }
  try {
    const [record, count] = await Promise.all([
      PortfolioLike.findOne({ visitorId }), PortfolioLike.countDocuments({ liked: true }),
    ]);
    res.json({ count, liked: record?.liked === true });
  } catch { res.status(500).json({ error: "Failed to fetch likes" }); }
});

// Set the desired state, rather than incrementing: retries cannot add extra likes.
router.post("/likes", async (req, res) => {
  const { visitorId, liked } = req.body ?? {};
  if (!isVisitorId(visitorId) || typeof liked !== "boolean") {
    res.status(400).json({ error: "Invalid like request" }); return;
  }
  try {
    try {
      await PortfolioLike.findOneAndUpdate({ visitorId }, { $set: { liked } }, { upsert: true, runValidators: true });
    } catch (error) {
      if ((error as { code?: number }).code !== 11000) throw error;
      await PortfolioLike.updateOne({ visitorId }, { $set: { liked } });
    }
    const count = await PortfolioLike.countDocuments({ liked: true });
    res.json({ count, liked });
  } catch { res.status(500).json({ error: "Failed to save like" }); }
});

export default router;
