import { Router } from "express";
import { chat } from "../controllers/chat.controller";

const chatRoutes = Router();

chatRoutes.post('/chat', chat)

export default chatRoutes;