const express = require("express");
const { loginFunction, logoutFunction, getCurrentUser } = require("../controllers/authController");
const { auth } = require("../middlewares/auth");
const router = express.Router();
router.post("/login", loginFunction);
router.post("/logout", logoutFunction);
router.get("/me", auth, getCurrentUser);
module.exports = router;
