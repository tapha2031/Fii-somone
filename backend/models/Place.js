const { DataTypes } = require("sequelize");
const sequelize = require("../database/db");

const Place = sequelize.define(
  "Place",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    location: {
      type: DataTypes.STRING,
    },
    category: {
      type: DataTypes.STRING,
    },
    image_url: {
      type: DataTypes.STRING,
    },
    price: {
      type: DataTypes.STRING,
    },
    phone: {
      type: DataTypes.STRING,
    },
    opening_hours: {
      type: DataTypes.STRING,
    },
  },
  {
    tableName: "places",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false,
  }
);

module.exports = Place;