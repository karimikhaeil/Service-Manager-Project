const express = require("express");
const multer = require("multer");
const authController = require("../controllers/authController");

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post(
  "/signUpClient",
  upload.single("profile_picture"),
  authController.signUpClient
);
router.post("/loginClient", authController.loginClient);
router.post(
  "/signUpBusiness",
  upload.single("profile_picture"),
  authController.signUpBusiness
);
router.post("/loginBusiness", authController.loginBusiness);
router.post(
  "/updateProfilePicture",
  upload.single("profile_picture"),
  authController.saveProfilePicture
);

router.post(
  "/updateBusinessInfo",
  upload.single("profile_picture"),
  authController.updateBusinessInfo
);



module.exports = router;
