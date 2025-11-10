import { pool } from '../config/db.js';

export class BaseModel {
    tableName = null;
    query = null;

    find(...rest) {
        let keys;

        if (rest.length > 1) {
            keys = rest.join(", ");
        } else if (!!rest[0]) {
            keys = rest[0];
        } else {
            keys = "*";
        }

        this.query = `SELECT ${keys} FROM ${this.tableName}`;
        return this;
    }

    where(key, value) {
        let text;
        if (typeof key === "object") {
            const conditions = Object.entries(key)
                .map(([k, v]) => `${k}='${v}'`)
                .join(" AND ");
            text = ` WHERE ${conditions}`;
        } else {
            text = ` WHERE ${key}='${value}'`;
        }

        this.query += text;
        return this;
    }

    orWhere(key, value) {
        let text;
        if (typeof key === "object") {
            const conditions = Object.entries(key)
                .map(([k, v]) => `${k}='${v}'`)
                .join(" AND ");
            text = ` or ${conditions}`;
        } else {
            text = ` or ${key}='${value}'`;
        }

        this.query += text;
        return this;
    }

    limit(number) {
        this.query += ` limit ${number}`;
        return this;
    }

    orderBy(name) {
        this.query += ` order by ${name}`;
        return this;
    }

    insert(obj) {
        let keys = Object.keys(obj).join(", ");
        let values = Object.values(obj).map(value => typeof value === 'number' ? value : `'${value}'`).join(', ');

        this.query = `INSERT INTO ${this.tableName}(${keys}) VALUES(${values})`;
        return this;
    }

    deleteById(id) {
        this.query = `DELETE FROM ${this.tableName} where id=${id}`;
        return this;
    }

    set(key, value) {
        if (!this.query) {
            this.query = `UPDATE ${this.tableName} set ${key}='${value}'`;
        } else {
            this.query += `, ${key}='${value}'`
        }

        return this;
    }

    async build() {
        return await pool.query(this.query);
    }
}