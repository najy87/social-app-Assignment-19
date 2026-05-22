import { NextFunction, Request, Response, Router } from "express";
import { multerUploadFile } from "../../common";
import userService from "./user.service";
import { Types } from "mongoose";
const router = Router();

router.post(
  "/profile-picture",
  multerUploadFile().single("profile-picture"),
  async (req: Request, res: Response, next: NextFunction) => {
    const data = await userService.uploadProfilePicture(
      req.file as Express.Multer.File,
      new Types.ObjectId("69e4f13ff1ad6cb0b554be40"),
    );
    return res.status(200).json({ massege: "success", data });
  },
);

export default router;
