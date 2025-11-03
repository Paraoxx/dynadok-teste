"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendMessage = void 0;
const amqplib_1 = __importDefault(require("amqplib"));
const sendMessage = async (queue, msg) => {
    const connection = await amqplib_1.default.connect("amqp://rabbitmq");
    const channel = await connection.createChannel();
    await channel.assertQueue(queue);
    channel.sendToQueue(queue, Buffer.from(msg));
    console.log("Mensagem enviada:", msg);
    setTimeout(() => { connection.close(); }, 500);
};
exports.sendMessage = sendMessage;
