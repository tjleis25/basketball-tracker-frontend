import type { Player } from "../types/Player";
import PlayerCard from "./PlayerCard";

interface PlayerListProps {
  players: Player[];
  loading: boolean;
  error: string | null;
  deleteError: string | null;
  updateError: string | null;
  editPlayerId: number | null;
  editName: string;
  editPosition: string;
  isUpdating: boolean;
  deletePlayerId: number | null;
  onEditNameChange: (name: string) => void;
  onEditPositionChange: (position: string) => void;
  onEditPlayer: (player: Player) => void;
  onUpdatePlayer: (playerId: number) => void;
  onDeletePlayer: (playerId: number) => void;
  onCancelEdit: () => void;
}

function PlayerList({
  players,
  loading,
  error,
  deleteError,
  updateError,
  editPlayerId,
  editName,
  editPosition,
  isUpdating,
  deletePlayerId,
  onEditNameChange,
  onEditPositionChange,
  onEditPlayer,
  onUpdatePlayer,
  onDeletePlayer,
  onCancelEdit,
}: PlayerListProps) {
  return (
    <>
      <h2>Player Dashboard</h2>
      {deleteError && <p role="alert">{deleteError}</p>}
      {loading && <p>Loading players...</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && players.length === 0 && <p>No players found.</p>}
      {!loading &&
        !error &&
        players.map((player) => (
          <PlayerCard
            key={player.id}
            player={player}
            isEditing={editPlayerId === player.id}
            editName={editName}
            editPosition={editPosition}
            isUpdating={isUpdating}
            isDeleting={deletePlayerId === player.id}
            isDeletePending={deletePlayerId !== null}
            updateError={updateError}
            onEditNameChange={onEditNameChange}
            onEditPositionChange={onEditPositionChange}
            onEditPlayer={onEditPlayer}
            onUpdatePlayer={onUpdatePlayer}
            onDeletePlayer={onDeletePlayer}
            onCancelEdit={onCancelEdit}
          />
        ))}
    </>
  );
}

export default PlayerList;
