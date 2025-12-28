const Category = require("../models/Category");

//create tag handler function
exports.createCategory = async (req, res) => {
    try{
        //fetch data
        const {name, description} = req.body;

        //validation
        if(!name || description){
            return res.status(400).json({
                success : false,
                message : "All fields are required.",
            });
        };

        //create entry in DB
        const categoryDetails = await Category.create({
            name : name,
            description : description,
        });
        console.log(categoryDetails);

        //return response
        return res.status(200).json({
            success : true,
            message : "Category created successfully.",
        });

    } catch(error){
        console.log(error);
    }
};

//get all tags handler function
exports.showAllCategories = async (req, res) => {
    console.log('here');
    
    try{
        const allTags = await Category.find({}, {name : true, description : true});
        res.status(200).json({
            success : true,
            message : "All categories returned successfully.", 
            data : allTags,
        })
    } catch(error){
        console.log(error);
        
        return res.status(500).json({
            success : false,
            message : error.message,
        });
    }
};

//category page details
exports.categoryPageDetails = async (req, res) => {
    try{
        //get categoryId
        const {categoryId} = req.body;

        //get courses for specified categoryId
        const selectedCategory = await Category.findById(categoryId)
                                                .populate("courses")
                                                .exec();
        
        //validation
        if(!selectedCategory){
            return res.status(404).json({
                success : false,
                message : "Data not found.",
            });
        }

        //get course for other categories
        const differentCategories = await Category.find({
            _id : {$ne : category},
        })
        .populate("courses")
        .exec();

        //top selling courses

        //return response
        return res.status(200).json({
            success : true,
            data : {
                selectedCategory,
                differentCategories,
            },
        });
    } catch(error) {
        console.log(error);
        return res.status(500).json({
            success : false,
            message : error.message,
        });
    }
};