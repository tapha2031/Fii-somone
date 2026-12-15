const fs = require("fs");
const path = require("path");
const { fn, col } = require("sequelize");
const Place = require("../models/Place");
const Rating = require("../models/Rating");

const removeUploadedFileIfExists = (imageUrl) => {
  if (!imageUrl || !imageUrl.startsWith("/uploads/")) return;
  const filePath = path.join(__dirname, "..", imageUrl);
  fs.unlink(filePath, () => {});
};

// Helper: compute average_rating & rating_count per place_id safely
const getRatingStatsMap = async (placeIds = null) => {
  const where = placeIds ? { place_id: placeIds } : undefined;
  const stats = await Rating.findAll({
    attributes: [
      "place_id",
      [fn("AVG", col("rating")), "average_rating"],
      [fn("COUNT", col("id")), "rating_count"],
    ],
    where,
    group: ["place_id"],
    raw: true,
  });

  const map = {};
  for (const row of stats) {
    map[row.place_id] = {
      average_rating:
        row.average_rating !== null ? Number(Number(row.average_rating).toFixed(1)) : null,
      rating_count: Number(row.rating_count) || 0,
    };
  }
  return map;
};

// Get all places with average_rating and rating_count
const getAllPlaces = async (req, res) => {
  try {
    const places = await Place.findAll({
      order: [["created_at", "DESC"]],
    });

    const statsMap = await getRatingStatsMap();

    const result = places.map((p) => {
      const plain = p.toJSON();
      const stats = statsMap[plain.id] || { average_rating: null, rating_count: 0 };
      return {
        ...plain,
        average_rating: stats.average_rating,
        rating_count: stats.rating_count,
      };
    });

    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({
      message: "Error getting places",
      error: err.message,
    });
  }
};

// Get one place by ID with average_rating and rating_count
const getPlaceById = async (req, res) => {
  const { id } = req.params;

  try {
    const place = await Place.findByPk(id);

    if (!place) {
      return res.status(404).json({
        message: "Place not found",
      });
    }

    const statsMap = await getRatingStatsMap([place.id]);
    const stats = statsMap[place.id] || { average_rating: null, rating_count: 0 };

    res.status(200).json({
      ...place.toJSON(),
      average_rating: stats.average_rating,
      rating_count: stats.rating_count,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error getting place",
      error: err.message,
    });
  }
};

// Add one place
const createPlace = async (req, res) => {
  const {
    name,
    description,
    location,
    category,
    image_url,
    price,
    opening_hours,
    phone,
  } = req.body || {};

  const resolvedImageUrl = req.file
    ? `/uploads/${req.file.filename}`
    : image_url || "";

  try {
    const newPlace = await Place.create({
      name,
      description,
      location,
      category,
      image_url: resolvedImageUrl,
      price,
      opening_hours,
      phone,
    });

    res.status(201).json({
      message: "Place added successfully",
      placeId: newPlace.id,
      place: newPlace,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error adding place",
      error: err.message,
    });
  }
};

// Update one place
const updatePlace = async (req, res) => {
  const { id } = req.params;
  const {
    name,
    description,
    location,
    category,
    image_url,
    price,
    opening_hours,
    phone,
  } = req.body || {};

  try {
    const place = await Place.findByPk(id);

    if (!place) {
      return res.status(404).json({
        message: "Place not found",
      });
    }

    let resolvedImageUrl = place.image_url;
    if (req.file) {
      removeUploadedFileIfExists(place.image_url);
      resolvedImageUrl = `/uploads/${req.file.filename}`;
    } else if (typeof image_url === "string" && image_url.trim() !== "") {
      resolvedImageUrl = image_url;
    }

    await place.update({
      name,
      description,
      location,
      category,
      image_url: resolvedImageUrl,
      price,
      opening_hours,
      phone,
    });

    res.status(200).json({
      message: "Place updated successfully",
      place,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error updating place",
      error: err.message,
    });
  }
};

// Delete one place
const deletePlace = async (req, res) => {
  const { id } = req.params;

  try {
    const place = await Place.findByPk(id);

    if (!place) {
      return res.status(404).json({
        message: "Place not found",
      });
    }

    removeUploadedFileIfExists(place.image_url);
    await place.destroy();

    res.status(200).json({
      message: "Place deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: "Error deleting place",
      error: err.message,
    });
  }
};

module.exports = {
  getAllPlaces,
  getPlaceById,
  createPlace,
  updatePlace,
  deletePlace,
};