const bcrypt = require("bcrypt");
const multer = require("multer");
const authService = require("../services/authService");

const signUpClient = async (req, res) => {
  const { email, password, business_id } = req.body;
  const profilePicture = req.file ? req.file.buffer : null;

  if (!email || !password || !business_id) {
    return res.status(400).json({ message: "All fields are required." });
  }

  try {
    const existingUser = await authService.getUserByEmail(email);

    if (existingUser) {
      return res.status(400).json({ message: "Email already exists." });
    }

    const userId = await authService.createUser(
      email,
      password,
      "client",
      business_id,
      profilePicture
    );
    res.status(201).json({ message: "Sign-up successful!", userId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

const loginClient = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "All fields are required." });
  }

  try {
    const user = await authService.getUserByEmail(email);

    if (
      !user ||
      !(await bcrypt.compare(password, user.password)) ||
      user.role !== "client"
    ) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    res.status(200).json({
      message: "Login successful!",
      user: {
        id: user.id,
        email,
        role: user.role,
        business_id: user.business_id,
        profile_picture: user.profile_picture,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

const signUpBusiness = async (req, res) => {
  const { email, password, business_id } = req.body;
  const profilePicture = req.file ? req.file.buffer : null;

  if (!email || !password || !business_id) {
    return res.status(400).json({ message: "All fields are required." });
  }

  try {
    const existingUser = await authService.getUserByEmail(email);

    if (existingUser) {
      return res.status(400).json({ message: "Email already exists." });
    }

    const userId = await authService.createUser(
      email,
      password,
      "admin",
      business_id,
      profilePicture
    );
    res.status(201).json({ message: "Business sign-up successful!", userId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

const loginBusiness = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "All fields are required." });
  }

  try {
    const user = await authService.getUserByEmail(email);

    if (
      !user ||
      !(await bcrypt.compare(password, user.password)) ||
      user.role !== "admin"
    ) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    res.status(200).json({
      message: "Login successful!",
      user: {
        id: user.id,
        email,
        role: user.role,
        business_id: user.business_id,
        profile_picture: user.profile_picture,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};
const storage = multer.memoryStorage();
const upload = multer({ storage });

const saveProfilePicture = async (req, res) => {
  const { userId } = req.body;

  if (!userId || !req.file) {
    return res
      .status(400)
      .json({ message: "User ID and profile picture are required." });
  }

  try {
    const profilePicture = req.file.buffer;
    const success = await authService.updateProfilePicture(
      userId,
      profilePicture
    );

    if (success) {
      res
        .status(200)
        .json({ message: "Profile picture updated successfully!" });
    } else {
      res.status(404).json({ message: "User not found." });
    }
  } catch (error) {
    console.error("Error updating profile picture:", error.message);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};
//
const updateBusinessInfo = async (req, res) => {
    const { userId, email, business_id } = req.body;
    const profilePicture = req.file ? req.file.buffer : null;

    if (!userId) {
        return res.status(400).json({ message: "User ID is required." });
    }

    try {
        const success = await authService.updateBusinessInfo(
            userId,
            email || null,
            business_id || null,
            profilePicture || null
        );

        if (success) {
            res.status(200).json({
                message: "Business information updated successfully!",
                profile_picture: profilePicture
                    ? `data:image/jpeg;base64,${profilePicture.toString("base64")}`
                    : null,
            });
        } else {
            res.status(404).json({ message: "User not found or no changes applied." });
        }
    } catch (error) {
        console.error("Error updating business info:", error.message);
        res.status(500).json({ message: "Server error. Please try again later." });
    }
};


//
module.exports = {
  signUpClient,
  loginClient,
  signUpBusiness,
  loginBusiness,
  saveProfilePicture,
  updateBusinessInfo, //
};
