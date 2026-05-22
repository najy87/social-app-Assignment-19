import { Types } from "mongoose";
import { ICloudProvider } from "../../common/cloud/cloud.interface";
import { s3CloudProvider } from "../../common/cloud/s3/init";
import {
  userRepository,
  UserRepository,
} from "../../DB/models/user/user.repository";

class UserService {
  constructor(
    private readonly cloudProvider: ICloudProvider,
    private readonly userRepository: UserRepository,
  ) {}
  async uploadProfilePicture(
    file: Express.Multer.File,
    userId: Types.ObjectId,
  ) {
    return await this.cloudProvider.uploadFile(
      file,
      `users/${userId.toString()}`,
    );
  }
  async profile(userId: Types.ObjectId) {
    return await this.userRepository.getOne({ _id: userId });
  }
}

export default new UserService(s3CloudProvider, userRepository);
