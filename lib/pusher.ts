import * as PusherPushNotifications from "@pusher/push-notifications-web";

export const initPusher = () => {
  return new PusherPushNotifications.Client({
    instanceId: process.env.NEXT_PUBLIC_PUSHER_BEAMS_INSTANCE_ID!,
  });
};

// Subscribe user to notifications
export const subscribeUser = async (userId: string) => {
  try {
    const beamsClient = initPusher();
    await beamsClient.start();
    await beamsClient.addDeviceInterest(`user-${userId}`);
    console.log(`Subscribed to notifications for user-${userId}`);
  } catch (error) {
    console.error("Pusher subscription error:", error);
  }
};