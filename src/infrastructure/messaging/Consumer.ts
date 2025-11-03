import amqp from "amqplib";

export const startConsumer = async (queue: string) => {
  const connection = await amqp.connect("amqp://rabbitmq");
  const channel = await connection.createChannel();
  await channel.assertQueue(queue);
  channel.consume(queue, msg => {
    if (msg) {
      console.log("Mensagem recebida:", msg.content.toString());
      channel.ack(msg);
    }
  });
};
