import { NextFunction, Request, Response } from "express";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import DB from "../db/db";

const db = new DB();

class AuthMiddleware {
  passport: any;
  localStrategy: LocalStrategy;

  constructor() {
    this.localStrategy = new LocalStrategy(function verify(
      username,
      password,
      done,
    ) {
      const user = db.findUser(username);
      if (!user) {
        return done(null, false, { message: "Incorrect username." });
      }
      if (user.password !== password) {
        return done(null, false, { message: "Incorrect password." });
      }
      return done(null, user);
    });
    this.passport = passport;

    this.passport.use(this.localStrategy);

    this.passport.serializeUser(function (user: any, cb: any) {
      process.nextTick(function () {
        cb(null, { id: user.id, username: user.username });
      });
    });

    this.passport.deserializeUser(function (user: any, cb: any) {
      process.nextTick(function () {
        return cb(null, user);
      });
    });
  }

  login() {
    return (req: Request, res: Response, next: NextFunction) =>
      this.passport.authenticate("local")(req, res, next);
  }
}

export default AuthMiddleware;
