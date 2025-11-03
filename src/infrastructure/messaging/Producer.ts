import amqp from "amqplib";

export const sendMessage = async (queue: string, msg: string) => {
  const connection = await amqp.connect("amqp://rabbitmq");
  const channel = await connection.createChannel();
  await channel.assertQueue(queue);
  channel.sendToQueue(queue, Buffer.from(msg));
  console.log("Mensagem enviada:", msg);
  setTimeout(() => { connection.close(); }, 500);
};
