// import database anbd make a connection with my model
const express = require('express');
const { db, Music } = require('./database/setup');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(express.json());

// Test database connection
async function testConnection() {
    try {
        await db.authenticate();
        console.log('Connection to database established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}

testConnection();

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port http://localhost:${PORT}`);
});

// GET /api/tracks - Get all music
app.get('/api/tracks', async (req, res) => {
    try {
        const track = await Music.findAll();
        res.json(track);
    } catch (error) { // handle erros
        console.error('Error fetching tracks:', error);
        res.status(500).json({ error: 'Failed to fetch tracks' });
    }
});

// get individual data
app.get('/api/tracks/:id', async (req, res) => {
    try {
        const track = await Music.findByPk(req.params.id);
    
        if (!track) { // handle errors
            return res.status(404).json({ error: 'Track not found' });
        }
    
        res.json(track);
    } catch (error) { // handle errors
        console.error('Error fetching track:', error);
        res.status(500).json({ error: 'Failed to fetch track' });
    }
});


// POST /api/tracks - Create new track
app.post('/api/tracks', async (req, res) => {
    try {
        const { songTitle,artistName,albumName,genre,duration,releaseYear } = req.body;
    
        const newTrack = await Music.create({
            songTitle,
            artistName,
            albumName,
            genre,
            duration,
            releaseYear
        });
    
        res.status(201).json(newTrack);
    } catch (error) { // handle errors
        console.error('Error creating track:', error);
        res.status(500).json({ error: 'Failed to create track' });
    }
});


// PUT /api/tracks/:id - Update existing track
app.put('/api/tracks/:id', async (req, res) => {
    try {
        const { songTitle,artistName,albumName,genre,duration,releaseYear } = req.body;
    
        const [updatedRowsCount] = await Music.update(
            { songTitle,artistName,albumName,genre,duration,releaseYear },
            { where: { trackId: req.params.id } }
        );
    
        if (updatedRowsCount === 0) {// handle errors
            return res.status(404).json({ error: 'Track not found' });
        }
    
        const updatedTrack = await Music.findByPk(req.params.id);
        res.json(updatedTrack);
    } catch (error) {// handle errors
        console.error('Error updating track:', error);
        res.status(500).json({ error: 'Failed to update track' });
    }
});

// DELETE /api/tracks/:id - Delete track
app.delete('/api/tracks/:id', async (req, res) => {
    try {
        const deletedRowsCount = await
    Music.destroy({
            where: { trackId: req.params.id }
        });
    
        if (deletedRowsCount === 0) {
            return res.status(404).json({ error: 'Track not found' }); // handle errors
        }
    
        res.json({ message: 'Track deleted successfully' });
    } catch (error) { // handle errors
        console.error('Error deleting track:', error);
        res.status(500).json({ error: 'Failed to delete track' });
  }
});