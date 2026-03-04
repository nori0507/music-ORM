// import packages
const { Sequelize, DataTypes } = require("sequelize");
require('dotenv').config();

// creat a new instance of sequelize
const db = new Sequelize({ 
    dialect: 'sqlite', 
    storage: `database/${process.env.DB_NAME}` || 'database/music_library.db', 
    logging: console.log // Not necessary, but shows SQL queries in the console 
})


// Define Music model
const Music = db.define('Music', {
  trackId: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  songTitle: {
    type: DataTypes.STRING,
    allowNull: false
  },
  artistName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  albumName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  genre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  duration: {
    type: DataTypes.INTEGER // in seconds
  },
  releaseYear: {
    type: DataTypes.INTEGER,
  }
});

// export the model and the connection to use in other files 
module.exports = { db, Music };

// check the connection and create the database
async function setupDatabase() { 
    try { 
        // see if there is any connections
        await db.authenticate(); 
        console.log('Connection to database established successfully.'); 

        // make matched databae with the specific model this whole project is generating
        await db.sync({ force: true })
        console.log('Database file created at:',`database/${process.env.DB_NAME}`); //pringitng pout a path to the database

        // disconnecting
        await db.close(); 
    } catch (error) { 
         console.error('Unable to connect to the database:', error); // handle errors
    } 
}

// run setup if this file is executed directly
if (require.main === module) {
    setupDatabase();
}