const Application = require("../models/Application");


// ADD APPLICATION
// exports.addApplication = async (req, res) => {
//   try {
//     const application = await Application.create(req.body);
//     res.json(application);
//   } catch (error) {
//     res.status(500).json(error.message);
//   }
// };

exports.addApplication = async (req, res) => {
  try {
    const application = await Application.create({
      ...req.body,
      userId: req.user.id
    });

    res.json(application);
  } catch (error) {
    res.status(500).json(error.message);
  }
};


// GET ALL APPLICATIONS
// exports.getApplications = async (req, res) => {
//   try {
//     const applications = await Application.find().populate("userId", "name email");
//     res.json(applications);
//   } catch (error) {
//     res.status(500).json(error.message);
//   }
// };
exports.getApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      userId: req.user.id
    });

    res.json(applications);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// UPDATE APPLICATION
exports.updateApplication = async (req, res) => {
  try {
    const updated = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    res.status(500).json(error.message);
  }
};


// DELETE APPLICATION
exports.deleteApplication = async (req, res) => {
  try {
    await Application.findByIdAndDelete(req.params.id);
    res.json("Application Deleted Successfully");
  } catch (error) {
    res.status(500).json(error.message);
  }
};