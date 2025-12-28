const express = require("express");
const router = express.Router();
const {auth} = require("../middlewares/auth");
const {
    deleteAccount,
    updateProfile,
    getAllUserDetails,
    updateDisplayPicture,
    getEnrolledCourse,
} = require("../controllers/Profile");

//Delete user Account
router.delete("/deleteProfile",auth, deleteAccount);
router.put("/updateProfile", auth, updateProfile);
router.get("/getUserDetails", auth, getAllUserDetails);

//Get enrolled Courses
router.get("/getEnrolledCourses", auth, getEnrolledCourse);
router.put("/updateDisplayPicture", auth, updateDisplayPicture);

module.exports = router;