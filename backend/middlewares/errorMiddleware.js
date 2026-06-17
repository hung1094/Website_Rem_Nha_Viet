const ApiError = require('../utils/ApiError');

const errorHandler = (err, req, res, next) => {
    let error = err;
    if (!(error instanceof ApiError)) {
        const statusCode = error.statusCode || 500;
        const message = error.message || "Lỗi hệ thống nội bộ";
        error = new ApiError(statusCode, message, [], err.stack);
    }

    res.status(error.statusCode).json({
        success: false,
        statusCode: error.statusCode,
        message: error.message,
        errors: error.errors,
        stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
};

module.exports = { errorHandler };