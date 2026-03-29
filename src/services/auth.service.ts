class AuthService {
  constructor() {}

  register(email: string, password: string) {
    return { email, password };
  }

  login(email: string, password: string) {
    return { email, password };
  }

  logout() {
    return { message: "logout" };
  }
}

export default AuthService;
