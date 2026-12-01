import { useEffect, useState } from "react";
import type { Player } from "./types/Player";
import { getPlayers, createPlayer, updatePlayer, deletePlayer } from "./services/playerServices";
import "./App.css";

function App() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);  
  const [createError, setCreateError] = useState<string | null>(null); // State for create player error
  const [deleteError, setDeleteError] = useState<string | null>(null); // State for delete player error   
  const [editPlayerId, setEditPlayerId] = useState<number | null>(null); // State for editing player ID
  const [editName, setEditName] = useState(""); // State for editing player name
  const [editPosition, setEditPosition] = useState(""); // State for editing player position
  const [updateError, setUpdateError] = useState<string | null>(null); // State for update player error
  const [isUpdating, setIsUpdating] = useState(false); // State for update player submission
  const [deletePlayerId, setDeletePlayerId] = useState<number | null>(null); // State for deleting player ID 



  
const handleCreatePlayer = async (
  e: React.SubmitEvent<HTMLFormElement>
) => {
  e.preventDefault();

  if (isSubmitting) return; // Prevent multiple submissions
  setIsSubmitting(true); // Set submitting state to true
  setCreateError(null); // Reset create error state

  try {
    const newPlayer = await createPlayer(name, position);

    setPlayers((prevPlayers) => [...prevPlayers, newPlayer]);

    setName("");
    setPosition("");
  } catch (error) {
    console.error("Error creating player:", error);
    setCreateError("Unable to create player. Please try again.");
  } finally {
    setIsSubmitting(false); // Reset submitting state
  }
};

const handleEditPlayer = (player: Player) => {
  setUpdateError(null); // Reset update error state
  setEditPlayerId(player.id);
  setEditName(player.name);
  setEditPosition(player.position ?? "");
}

const handleUpdatePlayer = async (playerId: number) => {
  if (isUpdating) return; // Prevent multiple submissions
  setIsUpdating(true); // Set updating state to true
  setUpdateError(null); // Reset update error state

  try {
    const updatedPlayer: Player = await updatePlayer(playerId, editName, editPosition);

    setPlayers((prevPlayers) =>
      prevPlayers.map((player) =>
        player.id === playerId ? updatedPlayer : player
      )
    );

    setEditPlayerId(null);
  } catch (error) {
    console.error("Error updating player:", error);
    setUpdateError("Unable to update player. Please try again.");
  } finally {
    setIsUpdating(false); // Reset updating state
  }
};

const handleDeletePlayer = async (playerId: number) => {
  if (deletePlayerId !== null || isUpdating) return; // Prevent multiple deletions or updates
 
  const confirmed = window.confirm("Are you sure you want to delete this player?"
  );
  if (!confirmed) return;

  setDeletePlayerId(playerId); // Set the player ID being deleted
  setDeleteError(null); // Reset delete error state

  try {
    await deletePlayer(playerId);

    setPlayers((prevPlayers) =>
      prevPlayers.filter((player) => player.id !== playerId)
    );
  } catch (error) {
    console.error("Error deleting player:", error);
    setDeleteError("Unable to delete player. Please try again.");
  } finally {
    setDeletePlayerId(null); // Reset the player ID being deleted
  }
};

  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const data = await getPlayers();
        setPlayers(data);
      } catch (error) {
        console.error("Error fetching players:", error);
        setError("Unable to load players");
      } finally {
        setLoading(false);
      }
    };
    fetchPlayers();
  }, []);

  return (
    <main>
      <h1>Basketball Development Tracker</h1>
      <h2>Add New Player</h2>
      <form onSubmit={handleCreatePlayer}>
        <div>
          <label htmlFor="name"> Player Name</label>
          <input
            id="name"
            type="text"
            value={name}
            disabled={isSubmitting} // Disable input when submitting
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="position"> Position</label>
          <input
            id="position"
            type="text"
            value={position}
            disabled={isSubmitting} // Disable input when submitting
            onChange={(e) => setPosition(e.target.value)}
          />
        </div>
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating Player..." : "Create Player"}
        </button>
      </form>
      {createError && <p role="alert">{createError}</p>}
      <h2>Player Dashboard</h2>
      {deleteError && <p role="alert">{deleteError}</p>}
      {loading && <p>Loading players...</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && players.length === 0 && <p>No players found.</p>}
      {!loading &&
        !error &&
        players.map((player) => (
          <div key={player.id}>
            {editPlayerId === player.id ? (
              <>
              <input
              aria-label="Player name"
              value={editName}
              disabled={isUpdating}
              onChange={(e) => setEditName(e.target.value)}
              />
              <input
              aria-label="Player position"
              value={editPosition}
              disabled={isUpdating}
              onChange={(e) => setEditPosition(e.target.value)}
              />
              <button
              type="button"
              disabled={isUpdating}
              onClick={() => handleUpdatePlayer(player.id)}
              >
              {isUpdating ? "Saving..." : "Save"}
              </button>
              <button
               type="button"
               disabled={isUpdating}
               onClick={() => setEditPlayerId(null)}
               >
                Cancel
               </button>
               {updateError && <p role="alert">{updateError}</p>}
              </>
            ): (
              <>
            <h3>{player.name}</h3>
            <p>Position: {player.position ?? "Not specified"}</p>
            <button type="button" disabled={isUpdating || deletePlayerId !== null} onClick={() => handleEditPlayer(player)}>
              Edit Player
            </button>
            <button type="button" disabled={isUpdating || deletePlayerId !== null} onClick={() => handleDeletePlayer(player.id)}>
              {deletePlayerId === player.id ? "Deleting..." : "Delete Player"}
            </button>
            </>
            )}
          </div>
        ))}
    </main>
  );
}

export default App;
