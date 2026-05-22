"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("../../common");
const jwt_utils_1 = require("../../common/utils/jwt.utils");
const user_repository_1 = require("../../DB/models/user/user.repository");
const redis_connect_1 = require("../../DB/redis.connect");
const init_1 = require("../../common/email/nodemailer/init");
const init_2 = require("../../common/cache/redis/init");
class AuthService {
    userRepository;
    mailProvider;
    cacheProvider;
    // private userRepository: UserRepository;
    // private mailProvider: IMailProvider;
    constructor(userRepository, mailProvider, cacheProvider) {
        this.userRepository = userRepository;
        this.mailProvider = mailProvider;
        this.cacheProvider = cacheProvider;
    }
    async signup(signupDTO) {
        // check user existance
        const { email } = signupDTO;
        const userExist = await this.userRepository.getOne({ email });
        if (userExist)
            throw new common_1.ConflictException("user already exists");
        // hash password
        signupDTO.password = await (0, common_1.hash)(signupDTO.password);
        // encryption phone
        if (signupDTO.phoneNumber)
            signupDTO.phoneNumber = (0, common_1.encryption)(signupDTO.phoneNumber);
        // send otp
        const otp = (0, common_1.generateOTP)();
        // send email
        await this.mailProvider.send(signupDTO.email, "confirm eamil", `<p>your otp to confirm eamil is ${otp}</p>`);
        // save otp in cash >> ttl
        await (0, redis_connect_1.setIntoCache)(`${signupDTO.email}:otp`, otp, 3 * 60);
        // create user into redis
        await (0, redis_connect_1.setIntoCache)(signupDTO.email, JSON.stringify(signupDTO), 3 * 24 * 60 * 60);
    }
    async verifyAccount(verifyAccountDTO) {
        // get from cache
        const userData = await (0, redis_connect_1.getFromCache)(verifyAccountDTO.email);
        if (!userData)
            throw new common_1.NotFoundException("user not found ");
        const otp = await (0, redis_connect_1.getFromCache)(`${verifyAccountDTO.email}:otp`);
        if (!otp)
            throw new common_1.BadRequestException("expire otp");
        if (otp != verifyAccountDTO.otp)
            throw new common_1.BadRequestException("invalid otp");
        // create into DB
        this.userRepository.create(JSON.parse(userData));
        // remove from redis
        await (0, redis_connect_1.deleteFromCache)(`${verifyAccountDTO.email}`);
        await (0, redis_connect_1.deleteFromCache)(`${verifyAccountDTO.email}:otp`);
    }
    async login(loginDTO) {
        // check user exist
        const userExist = await this.userRepository.getOne({
            email: loginDTO.email,
        });
        // if not exist throw error
        if (!userExist)
            throw new common_1.NotFoundException("usesr not found");
        // hash password
        // loginDTO.password = await hash(loginDTO.password); >> false because compare internaly hash the password
        // compare hashed password with hashed password from DB
        const match = await (0, common_1.compare)(loginDTO.password, userExist.password);
        // if not equal throw invalid credantails
        if (!match)
            throw new common_1.BadRequestException("invalid credantails");
        // generate tokens {access token , refresh token}
        const { accessToken, refreshToken } = (0, jwt_utils_1.generateTokens)({
            email: loginDTO.email,
            sub: userExist._id.toString(),
        });
        if (loginDTO.FCM) {
            // into cahce >> set
            await this.cacheProvider.addToSet(`${userExist._id.toString()}`, loginDTO.FCM);
        }
        return { accessToken, refreshToken };
    }
    async resetPassword(resetPasswordDTO) {
        // check is email exist
        const userExist = await this.userRepository.getOne({
            email: resetPasswordDTO.email,
        });
        if (!userExist)
            throw new common_1.NotFoundException("user not found");
        // check otp
        const otp = await (0, redis_connect_1.getFromCache)(`${resetPasswordDTO.email}:otp`);
        console.log(otp);
        if (otp != resetPasswordDTO.otp)
            throw new common_1.BadRequestException("invalid otp");
        // hash password
        resetPasswordDTO.newPassword = await (0, common_1.hash)(resetPasswordDTO.newPassword);
        // update password
        await this.userRepository.updateOne({ email: resetPasswordDTO.email }, { password: resetPasswordDTO.newPassword });
    }
    async sendOtp(sendOtpDTO) {
        // resend otp
        // check email into DB
        const userExistIntoDB = await this.userRepository.getOne({
            email: sendOtpDTO.email,
        });
        // check email into chace
        const userExistIntoCache = await (0, redis_connect_1.getFromCache)(sendOtpDTO.email);
        if (!userExistIntoCache && !userExistIntoDB)
            throw new common_1.NotFoundException("user not found, please signup first");
        // check already has a valid otp
        const otpExist = await (0, redis_connect_1.getFromCache)(`${sendOtpDTO.email}:otp`);
        if (otpExist)
            throw new common_1.BadRequestException("you already have a valid otp");
        // generate otp
        const otp = (0, common_1.generateOTP)();
        await (0, redis_connect_1.setIntoCache)(`${sendOtpDTO.email}:otp`, otp, 3 * 60);
        // await sendEmail({
        //   to: sendOtpDTO.email,
        //   subject: "resend otp",
        //   html: `<p>your otp is ${otp}</p>`,
        // });
        await this.mailProvider.send(sendOtpDTO.email, "resend otp", `<p>your otp is ${otp}</p>`);
    }
    async logout(userId, FCM) {
        // remove token from set >> fcm
        await this.cacheProvider.rmSet(`${userId}:FCM`, FCM);
    }
}
exports.default = new AuthService(user_repository_1.userRepository, init_1.nodemailerProvider, init_2.redisCacheProvider);
