const response = require("@/utils/response");

function handleNotFound(req, res) {
    response.error(res, 404, "Resource not found");
}

module.exports = handleNotFound;
