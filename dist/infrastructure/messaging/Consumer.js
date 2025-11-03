"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.startConsumer = void 0;
const amqplib_1 = __importDefault(require("amqplib"));
const startConsumer = async (queue) => {
    const connection = await amqplib_1.default.connect("amqp://rabbitmq");
    const channel = await connection.createChannel();
    await channel.assertQueue(queue);
    channel.consume(queue, msg => {
        if (msg) {
            console.log("Mensagem recebida:", msg.content.toString());
            channel.ack(msg);
        }
    });
};
exports.startConsumer = startConsumer;
