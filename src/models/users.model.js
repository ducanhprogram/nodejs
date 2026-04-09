const db = require("@/configs/db");

exports.findAll = async (page, limit) => {
    const offset = (page - 1) * limit;
    const [users] = await db.query(
        "select id, name, avatar, created_at from users where name is not null order by created_at desc limit ? offset ? ",
        [limit, offset],
    );

    return users;
};

exports.findById = async (id) => {
    const [result] = await db.query(`select * from users where id = ? or username = ?`, [id, id]);
    return result[0] ?? null;
};

exports.count = async () => {
    const [[{ total }]] = await db.query(`select count(*) as total from users`);
    return total;
};

exports.create = async (data) => {
    const { name, email, password } = data;
    const [result] = await db.query(`insert into users (name, email, password) values (?, ?, ?)`, [
        name,
        email,
        password,
    ]);

    return {
        id: result.insertId,
        ...data,
    };
};

exports.update = async (id, data) => {
    const { name, email, password } = data;
    const [result] = await db.query(
        `
        UPDATE users 
        SET name = ?, email = ?, password = ? 
        WHERE id= ?
    `,
        [name, email, password, id],
    );

    return {
        id,
        ...data,
    };
};

exports.remove = async (id) => {
    const [result] = await db.query(`delete from users where id= ?`, [id]);
    return result.affectedRows > 0;
};
