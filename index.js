import express from "express";
import { pool } from "./config/db.js";
import { userModel } from "./models/user.js";

const app = express();

app.get("/users", async (req, res) => {

    // const users = await userModel.find()
    //     .where("id", "3")
    //     .orWhere("name", "John")
    //     .orWhere({"surname": "White"})
    //     .limit(2)
    //     .build()

    // const users = await userModel.insert({name: "Tiko", surname: "Vardanyan", salary: 20000, type: "user"}).build()

    // const users = await userModel.deleteById(14).build()

    // const users = await userModel.set("salary", 500).set("type", "admin").where({name: "Tiko"}).build();

    res.send({ users })
})




const port = 4008;
app.listen(port, () => console.log(`http://localhost:${port}`));