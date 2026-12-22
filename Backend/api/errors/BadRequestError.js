const AppError = require("./AppError");

class BadRequestError extends AppError
{
    constructor(message = "Bad Request", options = {})
    {
        super(message, 
        {
            ...options,
            status: 400,
            name: "Bad Request Error",
            isOperational: true,
        });
    }
}

module.exports = BadRequestError;