const { checkSchema } = require("express-validator");
const handleValidationErrors = require("./handleValidationErrorsjs");

exports.createPost = [
    checkSchema({
        title: {
            notEmpty: true,
            errorMessage: "Trường này không được để trống",
        },
        content: {
            notEmpty: true,
            errorMessage: "Content không được trống",
        },
        description: {
            notEmpty: true,
            errorMessage: "Description không được trống",
        },
    }),
    handleValidationErrors,
];

exports.updatePost = [
    checkSchema({
        title: {
            optional: true,
            notEmpty: true,
            errorMessage: "Trường này không được để trống",
        },
        content: {
            optional: true,
            notEmpty: true,
            errorMessage: "Content không được trống",
        },
        description: {
            optional: true,
            notEmpty: true,
            errorMessage: "Description không được trống",
        },
    }),
    handleValidationErrors,
];
