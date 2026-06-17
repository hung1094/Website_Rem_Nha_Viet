class ApiResponse {
    constructor(statusCode, data, message = "Thành công") {
        this.statusCode = statusCode;
        this.data = data;
        this.message = message;
        this.success = statusCode < 400;
    }
}
module.exports = ApiResponse;