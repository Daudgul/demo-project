import { Request, Response, NextFunction } from "express";

const logger = (req: Request, _res: Response, next: NextFunction): void => {
  const now = new Date().toISOString();
  console.log("req" + req.method);
  next();
};
export default logger;
