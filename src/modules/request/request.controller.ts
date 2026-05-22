import { NextFunction, Request, Response, Router } from "express";
import requestService from "./request.service";
import { Types } from "mongoose";
import { id } from "zod/locales";
const router = Router();

router.post(
  "/:recevierId",
  async (req: Request, res: Response, next: NextFunction) => {
    await requestService.sendRequest(
      new Types.ObjectId("69e4f13ff1ad6cb0b554be40"),
      new Types.ObjectId(req.params.recevierId as string),
    );
    return res.sendStatus(204);
  },
);

router.post(
  "/accept/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    await requestService.acceptRequest(
      new Types.ObjectId("69f0f20b3c96bc4add5c5166"), // recevier
      new Types.ObjectId(req.params.id as string),
    );
    return res.sendStatus(204);
  },
);

router.delete(
  "/decline/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    await requestService.declineRequest(
      new Types.ObjectId("69f0f20b3c96bc4add5c5166"), // recevier
      new Types.ObjectId(req.params.id as string),
    );
    return res.sendStatus(204);
  },
);

router.delete(
  "/remove/:friendId",
  async (req: Request, res: Response, next: NextFunction) => {
    await requestService.removeFriend(
      new Types.ObjectId("69e4f13ff1ad6cb0b554be40"),
      new Types.ObjectId(req.params.friendId as string),
    );
    return res.sendStatus(204);
  },
);
export default router;
