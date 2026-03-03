const express = require("express");

const router = express.Router();

const convert =
require("../controllers/converterController");


router.post("/ad-to-bs",convert.adToBs);

router.post("/bs-to-ad",convert.bsToAd);

module.exports = router;