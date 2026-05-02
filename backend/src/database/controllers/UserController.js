import express from "express";
import { checkJwt } from "../middleware/JwtValidation";
import { UsersTable } from "../entities/User";
import router from express.Router;
import { client } from "../connectionManager";
import { auth } from "express-oauth2-jwt-bearer";

// GET: get user identity
router.get("/me", checkJwt, async(request, response) => {
  try {
    const auth0UserId = request.auth.payload.sub
  response.json({
    auth0UserId: auth0UserId
  })
}
 catch(err) {
     console.log(err)
  }
})

// for admin: DELETE user

export default router;