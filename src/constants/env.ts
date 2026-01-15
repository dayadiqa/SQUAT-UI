import dotenv from "dotenv";

dotenv.config();

export const ENV = {
  BASE_URL: process.env.BASE_URL || "",
};

export const CREDS = {
  USERNAME: process.env.SWAG_LABS_USERNAME || "",
  PASSWORD: process.env.SWAG_LABS_PASSWORD || "",
};
