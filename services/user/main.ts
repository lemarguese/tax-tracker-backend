import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { isValidObjectId } from 'mongoose';
import UserModel from '../../model/user';
import { HttpError } from "../../middleware/error";
import { DUMMY_HASH, EMAIL_RE, SALT_ROUNDS, SESSION_TTL_SECONDS } from "../../utils/user";

class UserService {
  UserModel: typeof UserModel;

  constructor () {
    this.UserModel = UserModel;
  }

  private get secret(): string {
    const secret = process.env.JWT_SECRET;
    if (!secret) throw new Error('JWT_SECRET is not set');
    return secret;
  }

  private validateCredentials(email: string, password: string) {
    if (!EMAIL_RE.test(email) || email.length > 254) {
      throw new HttpError(400, 'Invalid email');
    }
    // bcrypt only uses the first 72 bytes, so cap it
    if (typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password) > 72) {
      throw new HttpError(400, 'Password must be 8-72 characters');
    }
  }

  signToken(userId: string): string {
    return jwt.sign({ sub: userId }, this.secret, { expiresIn: SESSION_TTL_SECONDS });
  }

  // Call this from your auth middleware with req.cookies[AUTH_COOKIE_NAME]
  verifyToken(token: string): string {
    try {
      const payload = jwt.verify(token, this.secret) as jwt.JwtPayload;
      return payload.sub as string;
    } catch (e) {
      throw new HttpError(401, 'Invalid or expired session');
    }
  }

  async login (email: string, password: string) {
    if (!email || typeof password !== 'string') {
      throw new HttpError(400, 'Email and password are required');
    }

    const user = await this.UserModel.findOne({ email }).select('+password');
    const valid = await bcrypt.compare(password, user ? user.password : DUMMY_HASH);

    if (!user || !valid) {
      throw new HttpError(401, 'Invalid email or password');
    }

    return { user, token: this.signToken(user._id) };
  }

  async signup (email: string, password: string) {
    this.validateCredentials(email, password);

    const hash = await bcrypt.hash(password, SALT_ROUNDS);

    try {
      const user = await this.UserModel.create({ email, password: hash });
      return { user, token: this.signToken(user._id) };
    } catch (err: any) {
      if (err?.code === 11000) {
        throw new HttpError(409, 'An account with this email already exists');
      }
      throw err;
    }
  }

  async getById(id: string) {
    if (!isValidObjectId(id)) {
      throw new HttpError(400, 'Invalid user id');
    }

    const user = await this.UserModel.findById(id);
    if (!user) {
      throw new HttpError(404, 'User not found');
    }

    return user;
  }
}

export default UserService;
