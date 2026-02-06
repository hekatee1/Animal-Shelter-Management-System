const { successResponse } = require('../utils/apiResponse');

const uploadImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded',
      });
    }

    // Construct full URL or relative path
    const protocol = req.protocol;
    const host = req.get('host');
    const fileUrl = `${protocol}://${host}/uploads/${req.file.filename}`;
    
    return successResponse(res, { 
      url: fileUrl,
      filename: req.file.filename 
    }, 'Image uploaded successfully');
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  uploadImage,
};

