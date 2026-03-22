const router = require("express").Router(); 
const {
  addApplication,
  getApplications,
  updateApplication,
  deleteApplication
} = require("../controllers/applicationController");

const auth = require("../middleware/authMiddleware"); 
// Add Application
// router.post("/", addApplication);

// // Get All Applications
// router.get("/", getApplications);

// // Update Application
// router.put("/:id", updateApplication);

// // Delete Application
// router.delete("/:id", deleteApplication);

router.post("/", auth, addApplication);
router.get("/", auth, getApplications);
router.put("/:id", auth, updateApplication);
router.delete("/:id", auth, deleteApplication);

module.exports = router;