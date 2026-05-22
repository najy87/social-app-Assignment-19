"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = exports.getUser = void 0;
const user_model_1 = require("../../../DB/models/user/user.model");
const getUser = async () => {
    return {
        _id: "3402",
        name: "nagy",
        eamil: "fjiog",
        password: "3434",
        phonenumber: "20042",
    };
};
exports.getUser = getUser;
const createUser = async (parent, args) => {
    return await user_model_1.User.create(args);
};
exports.createUser = createUser;
