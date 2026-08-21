import UserRepository from '../repositories/userRepository';
const AuthRoute = {
    getPasswordByName(name: string): Promise<any> {
        return UserRepository.getPasswordByName(name);
    },
    getUsername(id: number): Promise<any> {
        return UserRepository.getUsername(id);
    },
    getPassword(id: number): Promise<any> {
        return UserRepository.getPassword(id);
    }
}

export default AuthRoute;