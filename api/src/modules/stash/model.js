'use strict'

module.exports = function(sequelize, DataTypes) {
  let Stash = sequelize.define('stashes', {
    name: {
      type: DataTypes.STRING
    },
    description: {
      type: DataTypes.TEXT
    }
  })

  Stash.associate = function(models) {
    Stash.hasMany(models.Subscription)
  }

  return Stash
}