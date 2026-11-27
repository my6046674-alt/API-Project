import userServices from "../services/user.services.js"

const getUsers = async (req, res)=>{
    const users = userServices.getUsers();

    res.json (JSON.parse(users));
};

export default {getUsers};