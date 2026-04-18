const { checkSchema } = require("express-validator");
const handleValidationErrors = require("./handleValidationErrors");
const db = require("@/configs/db");

exports.createUser = [
    (req, res, next) => {
        res.view = "admin/users/create";
        next();
    },
    checkSchema({
        name: {
            notEmpty: true,
            errorMessage: "Name is not empty",
        },
        email: {
            notEmpty: {
                errorMessage: "Email is not empty",
            },
            isEmail: {
                errorMessage: "Must be an email",
            },
            // đổi thành chữ thường
            normalizeEmail: true,
            custom: {
                options: async (value) => {
                    const [rows] = await db.query("SELECT id FROM users WHERE email = ?", [value]);
                    if (rows.length > 0) {
                        throw new Error("Email already exists");
                    }
                    return true;
                },
            },
        },

        username: {
            trim: true,
            notEmpty: {
                errorMessage: "Username is required",
            },
            isLength: {
                options: { min: 3, max: 50 },
                errorMessage: "Username must be between 3 and 50 characters",
            },
            matches: {
                options: /^[a-zA-Z0-9_]+$/,
                errorMessage: "Username can only contain letters, numbers, and underscores",
            },
        },

        password: {
            notEmpty: {
                errorMessage: "Password is required",
            },
            isLength: {
                options: { min: 8 },
                errorMessage: "Password must be at least 8 characters",
            },
            matches: {
                options: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/,
                errorMessage: "Password must include uppercase, lowercase, number, and special character",
            },
        },

        confirm_password: {
            notEmpty: {
                errorMessage: "Please confirm your password",
            },
            custom: {
                options: (value, { req }) => {
                    if (value !== req.body.password) {
                        throw new Error("Passwords do not match");
                    }
                    return true;
                },
            },
        },
    }),
    handleValidationErrors,
];
