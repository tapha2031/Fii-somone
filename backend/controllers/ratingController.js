const Rating = require("../models/Rating");
const Place = require("../models/Place");
const User = require("../models/User");

const fetchRatingsSummary = async (placeId, currentUserId) => {
  const rows = await Rating.findAll({
    where: { place_id: placeId },
    include: [
      {
        model: User,
        attributes: ["name"],
      },
    ],
    order: [
      ["updated_at", "DESC"],
      ["id", "DESC"],
    ],
  });

  const formattedRows = rows.map((r) => ({
    id: r.id,
    place_id: r.place_id,
    user_id: r.user_id,
    rating: r.rating,
    comment: r.comment,
    created_at: r.created_at,
    updated_at: r.updated_at,
    user_name: r.User ? r.User.name : "Utilisateur",
  }));

  const ratingCount = formattedRows.length;
  const averageRating =
    ratingCount > 0
      ? Number(
          (
            formattedRows.reduce((sum, r) => sum + Number(r.rating), 0) /
            ratingCount
          ).toFixed(1)
        )
      : null;

  const userRating = currentUserId
    ? formattedRows.find((r) => r.user_id === currentUserId) || null
    : null;

  return {
    average_rating: averageRating,
    rating_count: ratingCount,
    user_rating: userRating,
    ratings: formattedRows,
  };
};

const getPlaceRatings = async (req, res) => {
  const placeId = Number(req.params.id);
  if (!Number.isInteger(placeId) || placeId <= 0) {
    return res.status(400).json({ message: "Invalid place id" });
  }

  try {
    const currentUserId = req.user ? req.user.id : null;
    const summary = await fetchRatingsSummary(placeId, currentUserId);
    return res.status(200).json(summary);
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Error loading ratings", error: err.message });
  }
};

const upsertPlaceRating = async (req, res) => {
  const placeId = Number(req.params.id);
  const rating = Number(req.body.rating);
  const comment =
    typeof req.body.comment === "string" ? req.body.comment.trim() : "";

  if (!Number.isInteger(placeId) || placeId <= 0) {
    return res.status(400).json({ message: "Invalid place id" });
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return res
      .status(400)
      .json({ message: "Rating must be an integer between 1 and 5." });
  }

  try {
    const place = await Place.findByPk(placeId);
    if (!place) {
      return res.status(404).json({ message: "Place not found" });
    }

    const existingRating = await Rating.findOne({
      where: { place_id: placeId, user_id: req.user.id },
    });

    if (existingRating) {
      await existingRating.update({
        rating,
        comment: comment || null,
      });
    } else {
      await Rating.create({
        place_id: placeId,
        user_id: req.user.id,
        rating,
        comment: comment || null,
      });
    }

    const summary = await fetchRatingsSummary(placeId, req.user.id);
    return res.status(200).json({
      message: "Rating saved",
      ...summary,
    });
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Error saving rating", error: err.message });
  }
};

const deletePlaceRating = async (req, res) => {
  const placeId = Number(req.params.id);
  if (!Number.isInteger(placeId) || placeId <= 0) {
    return res.status(400).json({ message: "Invalid place id" });
  }

  try {
    const deletedCount = await Rating.destroy({
      where: { place_id: placeId, user_id: req.user.id },
    });

    if (deletedCount === 0) {
      return res.status(404).json({ message: "Rating not found" });
    }

    const summary = await fetchRatingsSummary(placeId, req.user.id);
    return res.status(200).json({
      message: "Rating deleted",
      ...summary,
    });
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Error deleting rating", error: err.message });
  }
};

module.exports = {
  getPlaceRatings,
  upsertPlaceRating,
  deletePlaceRating,
};