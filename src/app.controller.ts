// main function run;
import express, { NextFunction, Request, Response } from "express";
import { connectDB } from "./DB/connection";
import {
  authRouter,
  commentRouter,
  postRouter,
  requestRouter,
  userRouter,
} from "./modules";
import { BadRequestException, NotFoundException } from "./common";
import { redisConnect } from "./common/utils/redis.utils";
import { s3CloudProvider } from "./common/cloud/s3/init";
import { pipeline } from "node:stream";
import { promisify } from "node:util";
import { fireBasePushNotificationProvider } from "./common/notification/firebase/init";
import cors from "cors";
import { createHandler } from "graphql-http/lib/use/express";
import { GraphQLObjectType, GraphQLSchema } from "graphql/type";
import { userGqlQuery } from "./modules/user/graphql/user.query.gql";
import { postGqlQuery } from "./modules/post/graphql/post.query.gql";
import { commentGqlQuery } from "./modules/comment/graphql/comment.query.gql";
import { postMutationGql } from "./modules/post/graphql/post.mutation.gql";
import { GraphQLError } from "graphql";
const pipelinePromise = promisify(pipeline);
export function bootstrap() {
  const app = express();
  app.use(cors({ origin: "*" }));
  const port = 3000;
  app.get(
    "/uploads/*paths",
    async (req: Request, res: Response, next: NextFunction) => {
      console.log(req.params.paths);
      let key = (req.params.paths as string[]).join("/");
      console.log(key);
      const fileExist = await s3CloudProvider.getFile(key);
      if (!fileExist) throw new NotFoundException("not found");
      // fileExist.pipe(res);
      await pipelinePromise(fileExist, res);
    },
  );
  connectDB();
  redisConnect();
  // routing
  let query = new GraphQLObjectType({
    name: "Rootquery",
    fields: {
      ...userGqlQuery,
      ...postGqlQuery,
      ...commentGqlQuery,
    },
  });
  let mutation = new GraphQLObjectType({
    name: "RootMutation",
    fields: {
      ...postMutationGql,
    },
  });
  app.use(express.json());
  let schema = new GraphQLSchema({
    query,
    mutation,
  });
  app.all(
    "/graphql",
    createHandler({
      context: (req) => {
        const headers = req.headers;
        return { headers };
      },
      schema,
    }),
  );
  app.use("/auth", authRouter);
  app.use("/post", postRouter);
  app.use("/comment", commentRouter);
  app.use("/request", requestRouter);
  app.use("/user", userRouter);

  // test for notification
  app.post(
    "/send-natification",
    async (req: Request, res: Response, next: NextFunction) => {
      let fcmToken = req.body.token;
      await fireBasePushNotificationProvider.send(fcmToken, {
        title: "social-app >> welcome to push notification",
        body: "Firebase",
      });
      return res.sendStatus(204);
    },
  );

  // global error handler

  app.use((error: Error, req: Request, res: Response, next: NextFunction) => {
    return res.status((error.cause as number) || 500).json({
      massege: error.message,
      success: false,
      stack: error.stack,
      details: error instanceof BadRequestException ? error.details : undefined, // ternaly operator
    });
  });

  app.listen(port, () => {
    console.log(`app is running in port ${port}`);
  });
}
