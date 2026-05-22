"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user_friend_repository_1 = require("./../../DB/models/user-friend/user-friend.repository");
const common_1 = require("../../common");
const request_repository_1 = require("./../../DB/models/request/request.repository");
class RequestService {
    requestRepository;
    userFriendRepository;
    constructor(requestRepository, userFriendRepository) {
        this.requestRepository = requestRepository;
        this.userFriendRepository = userFriendRepository;
    }
    /**
     * @param senderId >> from token
     * @param receiverId >> from request.params
     */
    async sendRequest(senderId, receiverId) {
        // check block users >> to-do
        // check user friends
        const userFriendexist = await this.userFriendRepository.getOne({
            $or: [
                { user: senderId, friend: receiverId },
                { user: receiverId, friend: senderId },
            ],
        });
        if (userFriendexist)
            throw new common_1.BadRequestException("you are already friends");
        // check sender send request or recevier send request
        if (senderId.toString() == receiverId.toString()) {
            throw new common_1.BadRequestException("you can't send request to yourself ");
        }
        const requestExist = await this.requestRepository.getOne({
            $or: [
                { sender: senderId, receiver: receiverId },
                { sender: receiverId, receiver: senderId },
            ],
        });
        if (requestExist)
            throw new common_1.ConflictException("you already send request");
        // if no >> create request
        return await this.requestRepository.create({
            sender: senderId,
            receiver: receiverId,
        });
    }
    /**
     * @param userId >> from token
     * @param id >> requestId
     */
    async acceptRequest(userId, id) {
        // check request existance
        const requestExist = await this.requestRepository.getOne({ _id: id });
        if (!requestExist)
            throw new common_1.NotFoundException("request not found");
        // if yes , check recevier can accept request
        if (!requestExist.receiver.equals(userId))
            throw new common_1.UnAuthorizedException("you are not allowed to accept request");
        // delete request from requests table
        await this.requestRepository.deleteOne({ _id: id });
        // create user-friend
        await this.userFriendRepository.create({
            user: userId, // recevier
            friend: requestExist.sender,
        });
    }
    /**
     *
     * @param userId >> from token
     * @param id >> requestId
     */
    async declineRequest(userId, id) {
        // check request exist
        const requestEixst = await this.requestRepository.getOne({ _id: id });
        if (!requestEixst)
            throw new common_1.NotFoundException("request not found");
        // if yes >> sender or recevier
        if (!userId.equals(requestEixst.sender) &&
            !userId.equals(requestEixst.receiver))
            throw new common_1.UnAuthorizedException("you are not allowed to decline or cancel request");
        // delete from requests table
        await this.requestRepository.deleteOne({ _id: id });
    }
    async declineRequest2(userId, id) {
        // 1 query to DB
        const { deletedCount } = await this.requestRepository.deleteOne({
            _id: id,
            $or: [{ sender: userId }, { receiver: userId }],
        });
        if (deletedCount == 0)
            throw new common_1.BadRequestException("request not found or you are not allowed to decline or cancel reuqest ");
    }
    /**
     *
     * @param userId >> from token
     * @param friendId
     */
    async removeFriend(userId, friendId) {
        // check user-friendExist
        if (userId.equals(friendId))
            throw new common_1.BadRequestException("you are not allowed to remove yourself");
        const { deletedCount } = await this.userFriendRepository.deleteOne({
            $or: [
                { user: userId, friend: friendId },
                { user: friendId, friend: userId },
            ],
        });
        if (deletedCount == 0)
            throw new common_1.NotFoundException("you are not friends");
        // check user or friend can reamove
        // if yes >> delete from user-friend table
    }
}
exports.default = new RequestService(new request_repository_1.RequestRepository(), new user_friend_repository_1.UserFriendRepository());
