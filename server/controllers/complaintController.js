const Complaint = require("../models/Complaint");
const cloudinary = require("../config/cloudinary");

/* ================= CREATE ================= */
exports.createComplaint = async (req, res) => {
  try {
    const { title, description, category, locationName } = req.body || {};

    let imageUrl = "";

    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "citypulse" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );

        stream.end(req.file.buffer);
      });

      imageUrl = result.secure_url;
    }

    const complaint = await Complaint.create({
      title,
      description,
      category,
      locationName,
      image: imageUrl,
      createdBy: req.user,
      status: "pending",
      votes: 0
    });

    res.json(complaint);

  } catch (err) {
    console.error(err);
    res.status(500).json(err.message);
  }
};


/* ================= GET ================= */
exports.getComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find();
    res.json(complaints);
  } catch (err) {
    res.status(500).json(err.message);
  }
};


/* ================= STATUS ================= */
exports.updateStatus = async (req, res) => {
  const updated = await Complaint.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );

  res.json(updated);
};


/* ================= VOTE ================= */
exports.voteComplaint = async (req, res) => {
  const updated = await Complaint.findByIdAndUpdate(
    req.params.id,
    { $inc: { votes: 1 } },
    { new: true }
  );

  res.json(updated);
};


/* ================= DELETE (NEW) ================= */
exports.deleteComplaint = async (req, res) => {
  await Complaint.findByIdAndDelete(req.params.id);
  res.json({ message: "Complaint deleted" });
};
