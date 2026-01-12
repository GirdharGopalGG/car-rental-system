import express from 'express';
const app = express();
const PORT = process.env.PORT || 3000;
app.get('/auth/signup', async (req, res) => {
    res.send('hello');
});
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
