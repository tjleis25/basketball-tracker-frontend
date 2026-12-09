import type { Player } from "../types/Player";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("VITE_API_BASE_URL is not configured.");
}

const API_URL = `${API_BASE_URL}/players`;

export const getPlayers = async (): Promise<Player[]> => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Failed to fetch players");
  }
  return response.json();
};

export const createPlayer = async (
  name: string,
  position: string,
): Promise<Player> => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
      position: position.trim() || null,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to create player");
  }

  return response.json();
};

export const updatePlayer = async (
  playerId: number,
  name: string,
  position: string,
): Promise<Player> => {
  const response = await fetch(`${API_URL}/${playerId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
      position: position.trim() || null,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to update player");
  }

  return response.json();
};

export const deletePlayer = async (playerId: number): Promise<void> => {
  const response = await fetch(`${API_URL}/${playerId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete player");
  }
};
