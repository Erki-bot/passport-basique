import users from "./users.json";

class DB {
  findUser(username: string) {
    return users.find((user) => user.username === username);
  }

  findUserByEmail(email: string) {
    return users.find((user) => user.email === email);
  }
}

export default DB;
