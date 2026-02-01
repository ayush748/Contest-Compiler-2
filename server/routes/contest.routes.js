import express from "express";
import Contest from "../models/Contest.js";
import auth from "../middleware/auth.js";

const router = express.Router();

/**
 * CREATE CONTEST
 */
router.post("/create", auth, async (req, res) => {
  try {
    const { title } = req.body;
    if (!title) return res.status(400).json({ message: "Title required" });

    const contest = await Contest.create({
      title,
      organizer: req.user.id,
      participants: [req.user.id],
      joinRequests: [],
      questions: [],
      status: "waiting",
      joinCode: Math.random().toString(36).substring(2, 8).toUpperCase(),
    });

    res.status(201).json(contest);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * GET CONTEST DETAILS (for lobby or add question)
 */
router.get("/:id", auth, async (req, res) => {
  try {
    const contest = await Contest.findById(req.params.id)
      .populate("organizer", "name")
      .populate("participants", "name")
      .populate("joinRequests", "name");

    if (!contest) return res.status(404).json({ message: "Contest not found" });

    res.json(contest);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * REQUEST JOIN (PARTICIPANT)
 */
router.post("/request-join", auth, async (req, res) => {
  try {
    const { joinCode } = req.body;

    const contest = await Contest.findOne({ joinCode });
    if (!contest)
      return res.status(404).json({ message: "Contest not found" });

    if (
      contest.participants.includes(req.user.id) ||
      contest.joinRequests.includes(req.user.id)
    ) {
      return res.status(400).json({
        message: "Already joined or requested",
        contestId: contest._id
      });
    }

    contest.joinRequests.push(req.user.id);
    await contest.save();

    res.json({ message: "Join request sent", contestId: contest._id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * APPROVE PARTICIPANT (ORGANIZER ONLY)
 */
router.post("/:id/approve", auth, async (req, res) => {
  try {
    const { id } = req.params;
    const { participantId } = req.body;

    const contest = await Contest.findById(id);
    if (!contest) return res.status(404).json({ message: "Contest not found" });

    if (contest.organizer.toString() !== req.user.id)
      return res.status(403).json({ message: "Not organizer" });

    if (!contest.joinRequests.includes(participantId))
      return res.status(400).json({ message: "No such join request" });

    // move participant from joinRequests to participants
    contest.participants.push(participantId);
    contest.joinRequests = contest.joinRequests.filter(
      id => id.toString() !== participantId
    );

    await contest.save();

    const updatedContest = await Contest.findById(id)
      .populate("participants", "name")
      .populate("joinRequests", "name")
      .populate("organizer", "name");

    res.json(updatedContest);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * ADD QUESTION (ORGANIZER ONLY)
 */
router.post("/:id/add-question", auth, async (req, res) => {
  try {
    const { id } = req.params;
    const { question, options, correct } = req.body;

    if (!question || !options || !correct)
      return res.status(400).json({ message: "All fields required" });

    const contest = await Contest.findById(id);
    if (!contest)
      return res.status(404).json({ message: "Contest not found" });

    if (contest.organizer.toString() !== req.user.id)
      return res.status(403).json({ message: "Not organizer" });

    contest.questions.push({ question, options, correct });
    await contest.save();

    res.json(contest);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
