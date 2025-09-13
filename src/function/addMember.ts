import AddMember from "../types/addMember";
import axios, { AxiosResponse } from "axios";

export async function addMember(
  guildId: string,
  userId: string,
  botToken: string,
  access_token: string
): Promise<Partial<AddMember>> {
  const payload: { access_token: string } = {
    access_token,
  };

  try {
    const response: AxiosResponse<Partial<AddMember>> = await axios.put(
      `https://discord.com/api/v10/guilds/${guildId}/members/${userId}`,
      payload,
      {
        headers: {
          Authorization: `Bot ${botToken}`,
          "Content-Type": "application/json",
          "X-RateLimit-Precision": "millisecond",
          "User-Agent": "DiscordBot (https://discord.js.org, 0.0.0)",
        },
      }
    );

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        `Failed to add member to guild: ${
          error.response?.status
        } - ${JSON.stringify(error.response?.data)}`
      );
    }
    throw error;
  }
}
