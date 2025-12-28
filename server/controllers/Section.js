const Section = require("../models/Section");
const Course = require("../models/Course");

exports.createSection = async (req, res) => {
    try{
        //data fetch
        const {sectionName, courseId} = req.body;

        //data validation
        if(!sectionName || !courseId){
            return res.status(400).json({
                success : false,
                message : "Missing properties.",
            });
        }

        //create section
        const newSection = await Section.create({sectionName});

        //update course with section ObjectId
        const updatedCourseDetails = await Course.findByIdAndUpdate(
            courseId,
            {$push : {courseContent : newSection._id}},
            {new : true},
        ).populate("courseContent");

        //return response
        return res.status(200).json({
            success : true,
            message : "Section created successfully.",
            updatedCourseDetails,
        })
    } catch (error) {
        return res.status(500).json({
            success : false,
            message : "Unable to create section, try again later.",
            error : error.message,
        });
    }
}

exports.updateSection = async (req, res) => {
    try{
        //data input
        const {sectionName, sectionId} = req.body;

        //data validation
        if(!sectionname || !courseId){
            return res.status(400).json({
                success : false,
                message : "Missing properties.",
            });
        }

        //update data
        const section = await Section.findByIdAndUpdate(sectionId, {sectionName}, {new : true});

        //return res
        return res.status(200).json({
            success : true,
            message : "Section updated successfully.",
        });

    } catch (error) {
        return res.status(500).json({
            success : false,
            message : "Unable to update, try again later.",
            error : error.message,
        });
    }
}

exports.deleteSection = async (req, res) => {
    try{
        //get ID
        const {sectionId} = req.body;

        //use findByIdAndDelete
        await Section.findByIdAndDelete(sectionId);

        //return response
        return res.status(200).json({
            success : true,
            message : "Section deleted successfully.",
        });
    } catch(error){
        return res.status(500).json({
            success : false,
            message : "Unable to delete section.",
            error : error.message,
        });
    }
};