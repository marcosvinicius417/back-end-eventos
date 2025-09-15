import { UserRepository } from "../repositories/user.repository";

export class AuthService {
  constructor(private userRepository: UserRepository) {}

  async login(
    email: string,
    password: string
  ): Promise<{ id: string; name: string; email: string }> {
    const user = await this.userRepository.findByEmailAndToken(email, password);
    if (!user) {
      throw new Error("Invalid email or password");
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
    };
  }
}
