const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

const {
  createComplaint,
  getComplaints,
  updateStatus,
  voteComplaint,
  deleteComplaint
} = require("../controllers/complaintController");


router.post("/", auth, upload.single("image"), createComplaint);

router.get("/", getComplaints);

router.put("/status/:id", auth, updateStatus);

router.put("/vote/:id", auth, voteComplaint);

router.delete("/:id", auth, deleteComplaint);

module.exports = router;
