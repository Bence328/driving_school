const { NotFoundError, AppError } = require("../errors");

function notFound(req, res, next)
{
    throw new NotFoundError();
}

function showError(error, req, res, next)
{
    if(!(error instanceof AppError))
    {
        const stack = error.stack;

        error = new AppError("Unexpected error occured", 
        {
            details:
            { 
                message: error.message,
                stack, 
            },
        });
    }

	delete error.details.message;

    res.status(error.status).json(
    {
        msg: error.message,
        status: error.status,
        ...error,
    });
}

module.exports = [ notFound, showError ];