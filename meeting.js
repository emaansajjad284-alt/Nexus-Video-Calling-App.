const express = require('express');
const router = express.Router();

router.get('/test', (req, res) => res.send("Meeting Route Working"));

module.exports = router;