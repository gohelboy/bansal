import {
  failedResponse,
  successResponseWithData,
  InternalServerError,
} from "@/utils/responseHandler";
import { cookies } from "next/headers";
const { dbConnection } = require("@/utils/connection");
const JWT = require("jsonwebtoken");

await dbConnection();

const AdminCredentail = {
  id: 1,
  name: "Admin",
  email: "admin@gmail.com",
  password: "Admin@123",
};

export const POST = async (request) => {
  try {
    const { email, password } = await request.json();

    if (!email || !password)
      return failedResponse("Please provide email and password");

    if (
      email !== AdminCredentail.email ||
      password !== AdminCredentail.password
    ) {
      return failedResponse("Incorrect email or password");
    }

    const token = JWT.sign(
      { email: AdminCredentail.email },
      process.env.JWT_SECRET
    );

    cookies().set("token", token, { httpOnly: true, secure: true });

    return successResponseWithData(
      { email: AdminCredentail.email, id: AdminCredentail.id },
      "Logged in successfully",
      token
    );
  } catch (err) {
    console.error(err);
    return InternalServerError(err);
  }
};
