const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({schemaImageUrl:`${req.headers.host}/assets/schema.png`,message:"Open this url in browser to view schema."});
});

module.exports = router;
