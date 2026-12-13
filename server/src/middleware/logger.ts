import morgan from "morgan";

const isProduction = process.env.NODE_ENV === "production"

export const logger = morgan (isProduction ? "combined" : "dev");
