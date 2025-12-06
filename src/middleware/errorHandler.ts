import { Request, Response, NextFunction } from "express";

import { AppError, ValidationError, NotFoundError } from "../utils/errors";
import mongoose from "mongoose";
const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  console.error("err", err);
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ error: err.message });
    return;
  }
  if (err instanceof mongoose.Error.CastError) {
    res.status(400).json({ error: "Invalid Format" });
    return;
  }
  if (err instanceof mongoose.Error.ValidationError) {
    res.status(400).json({ error: err.message });
    return;
  }
  res.status(500).json({ error: "Internal eerver err" });
};

export default errorHandler;
