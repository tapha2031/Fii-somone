const { DataTypes } = require("sequelize");
const sequelize = require("../database/db");
const Place = require("./Place");
const User = require("./User");

const Rating = sequelize.define(
  "Rating",
  {
    place_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    rating: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 1, max: 5 },
    },
    comment: {
      type: DataTypes.TEXT,
    },
  },
  {
    tableName: "ratings",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    indexes: [{ unique: true, fields: ["place_id", "user_id"] }],
  }
);

Place.hasMany(Rating, { foreignKey: "place_id", onDelete: "CASCADE" });
Rating.belongsTo(Place, { foreignKey: "place_id" });

User.hasMany(Rating, { foreignKey: "user_id", onDelete: "CASCADE" });
Rating.belongsTo(User, { foreignKey: "user_id" });

module.exports = Rating;