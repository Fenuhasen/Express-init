import UserRepository from '../repositories/userRepository';
const AuthRoute = {
    getUsername(): string {
        return UserRepository.getUsername();
    },
    getPassword(): string {
        return UserRepository.getPassword();
    }
}

export default AuthRoute;