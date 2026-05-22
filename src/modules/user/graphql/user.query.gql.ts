import { Types } from "mongoose";
import userService from "../user.service";
import { userGqlType } from "./user.type.gql";

export const userGqlQuery = {
  user: {
    type: userGqlType,
    resolve: async () => {
      return await userService.profile(
        new Types.ObjectId("69e4f13ff1ad6cb0b554be40"),
      );
    },
  },
};
