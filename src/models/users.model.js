const db = require("@/configs/db");

// Lấy danh sách user (pagination)
exports.findAll = async (page = 1, limit = 10) => {
    const offset = (page - 1) * limit;

    const [users] = await db.query(
        `
        SELECT 
            id, name, email, username, avatar, role, status, created_at
        FROM users 
        ORDER BY created_at ASC 
        LIMIT ? OFFSET ?
        `,
        [limit, offset],
    );

    return users;
};

// Lấy chi tiết user (id hoặc username)
exports.findById = async (id) => {
    const [rows] = await db.query(`SELECT * FROM users WHERE id = ? OR username = ? LIMIT 1`, [id, id]);

    return rows[0] || null;
};

exports.findByEmail = async (email) => {
    const [rows] = await db.query(`SELECT * FROM users WHERE email = ? LIMIT 1`, [email]);
    return rows[0] || null;
};

exports.findByEmailAndPassword = async (email, password) => {
    const [users] = await db.query(`select * from users where email = ? and password = ?`, [email, password]);
    return users[0];
};

// Đếm tổng user
exports.count = async () => {
    const [[{ total }]] = await db.query(`SELECT COUNT(*) as total FROM users`);
    return total;
};

// Tạo user
exports.create = async (data) => {
    const { name, email, password, username, role, birthday, avatar, phone, gender, rel_status, status, bio, address } =
        data;

    const [result] = await db.query(
        `
        INSERT INTO users (
            name, email, password, username, role,
            birthday, avatar, phone, gender,
            rel_status, status, bio, address,
            created_at, updated_at
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
        `,
        [name, email, password, username, role, birthday, avatar, phone, gender, rel_status, status, bio, address],
    );

    return {
        id: result.insertId,
        ...data,
    };
};

// Update user
exports.update = async (id, data) => {
    const {
        name,
        email,
        password,
        username,
        role,
        birthday,
        avatar,
        phone,
        gender,
        rel_status,
        status,
        bio,
        address,
        blocked_at,
    } = data;

    await db.query(
        `
        UPDATE users SET
            name = ?,
            email = ?,
            password = ?,
            username = ?,
            role = ?,
            birthday = ?,
            avatar = ?,
            phone = ?,
            gender = ?,
            rel_status = ?,
            status = ?,
            bio = ?,
            address = ?,
            blocked_at = ?,
            updated_at = NOW()
        WHERE id = ?
        `,
        [
            name,
            email,
            password,
            username,
            role,
            birthday,
            avatar,
            phone,
            gender,
            rel_status,
            status,
            bio,
            address,
            blocked_at,
            id,
        ],
    );

    return {
        id,
        ...data,
    };
};

// Xoá user
exports.remove = async (id) => {
    const [result] = await db.query(`DELETE FROM users WHERE id = ?`, [id]);

    return result.affectedRows > 0;
};
