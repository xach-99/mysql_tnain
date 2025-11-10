// import {pool} from '../config/db.js';
import { BaseModel } from './base.js';

export class UserModel extends BaseModel {
    tableName = "users"
    // query = null

    // findAll(){
    //     if(!this.tableName) return;

    //     this.query = `SELECT * FROM ${this.tableName}`
    // }

    // async build(){
    //     return await pool.query(this.query)
    // }
}

export const userModel = new UserModel()