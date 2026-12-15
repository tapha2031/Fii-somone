const express = require("express");
const router = express.Router();
const {
  getAllPlaces,
  getPlaceById,
  createPlace,
  updatePlace,
  deletePlace,
} = require("../controllers/placeController");
const {
  getPlaceRatings,
  upsertPlaceRating,
  deletePlaceRating,
} = require("../controllers/ratingController");
const {
  requireAuth,
  requireRole,
  optionalAuth,
} = require("../middleware/authMiddleware");
const uploadSingleImage = require("../middleware/uploadMiddleware");

router.get("/", getAllPlaces);
router.get("/:id", getPlaceById);

// Reviews & Ratings
router.get("/:id/ratings", optionalAuth, getPlaceRatings);
router.post("/:id/ratings", requireAuth, upsertPlaceRating);
router.delete("/:id/ratings", requireAuth, deletePlaceRating);

// Admin Place CRUD
router.post(
  "/",
  requireAuth,
  requireRole("admin"),
  uploadSingleImage,
  createPlace
);
router.put(
  "/:id",
  requireAuth,
  requireRole("admin"),
  uploadSingleImage,
  updatePlace
);
router.delete("/:id", requireAuth, requireRole("admin"), deletePlace);

module.exports = router;