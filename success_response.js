export async function successRes(res, data, statusCode = 200, message = 'Success') {
    return res.status(statusCode).json({
        status: 'success',
        message,
        data
    });
}