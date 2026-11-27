import fs from "fs/promises";

const getUsers = async ()=>{
    const users = await fs.readFile("data/users.json", "utf-8");

    return users;
}

export default {getUsers}
