import { Types } from "mongoose";
import { SYS_USER_RELATION } from "../enums";

export interface IuserFriend {
    user:Types.ObjectId;
    friend:Types.ObjectId;
    closeFriend:boolean;
    relationship ?: SYS_USER_RELATION 
}