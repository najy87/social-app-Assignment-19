"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bootstrap = bootstrap;
// main function run;
const express_1 = __importDefault(require("express"));
const connection_1 = require("./DB/connection");
const modules_1 = require("./modules");
const common_1 = require("./common");
const redis_utils_1 = require("./common/utils/redis.utils");
const init_1 = require("./common/cloud/s3/init");
const node_stream_1 = require("node:stream");
const node_util_1 = require("node:util");
const init_2 = require("./common/notification/firebase/init");
const cors_1 = __importDefault(require("cors"));
const express_2 = require("graphql-http/lib/use/express");
const type_1 = require("graphql/type");
const user_query_gql_1 = require("./modules/user/graphql/user.query.gql");
const post_query_gql_1 = require("./modules/post/graphql/post.query.gql");
const comment_query_gql_1 = require("./modules/comment/graphql/comment.query.gql");
const post_mutation_gql_1 = require("./modules/post/graphql/post.mutation.gql");
const pipelinePromise = (0, node_util_1.promisify)(node_stream_1.pipeline);
function bootstrap() {
    const app = (0, express_1.default)();
    app.use((0, cors_1.default)({ origin: "*" }));
    const port = 3000;
    app.get("/uploads/*paths", async (req, res, next) => {
        console.log(req.params.paths);
        let key = req.params.paths.join("/");
        console.log(key);
        const fileExist = await init_1.s3CloudProvider.getFile(key);
        if (!fileExist)
            throw new common_1.NotFoundException("not found");
        // fileExist.pipe(res);
        await pipelinePromise(fileExist, res);
    });
    (0, connection_1.connectDB)();
    (0, redis_utils_1.redisConnect)();
    // routing
    let query = new type_1.GraphQLObjectType({
        name: "Rootquery",
        fields: {
            ...user_query_gql_1.userGqlQuery,
            ...post_query_gql_1.postGqlQuery,
            ...comment_query_gql_1.commentGqlQuery,
        },
    });
    let mutation = new type_1.GraphQLObjectType({
        name: "RootMutation",
        fields: {
            ...post_mutation_gql_1.postMutationGql,
        },
    });
    app.use(express_1.default.json());
    let schema = new type_1.GraphQLSchema({
        query,
        mutation,
    });
    app.all("/graphql", (0, express_2.createHandler)({
        context: (req) => {
            const headers = req.headers;
            return { headers };
        },
        schema,
    }));
    app.use("/auth", modules_1.authRouter);
    app.use("/post", modules_1.postRouter);
    app.use("/comment", modules_1.commentRouter);
    app.use("/request", modules_1.requestRouter);
    app.use("/user", modules_1.userRouter);
    // test for notification
    app.post("/send-natification", async (req, res, next) => {
        let fcmToken = req.body.token;
        await init_2.fireBasePushNotificationProvider.send(fcmToken, {
            title: "social-app >> welcome to push notification",
            body: "Firebase",
        });
        return res.sendStatus(204);
    });
    // global error handler
    app.use((error, req, res, next) => {
        return res.status(error.cause || 500).json({
            massege: error.message,
            success: false,
            stack: error.stack,
            details: error instanceof common_1.BadRequestException ? error.details : undefined, // ternaly operator
        });
    });
    app.listen(port, () => {
        console.log(`app is running in port ${port}`);
    });
}
