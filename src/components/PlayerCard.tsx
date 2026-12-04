import type { Player } from "../types/Player";

interface PlayerCardProps {
  player: Player;
  isEditing: boolean;
  editName: string;
  editPosition: string;
  isUpdating: boolean;
  isDeleting: boolean;
  isDeletePending: boolean;
  updateError: string | null;
  onEditNameChange: (name: string) => void;
  onEditPositionChange: (position: string) => void;
  onEditPlayer: (player: Player) => void;
  onUpdatePlayer: (playerId: number) => void;
  onDeletePlayer: (playerId: number) => void;
  onCancelEdit: () => void;
}

function PlayerCard({
  player,
  isEditing,
  editName,
  editPosition,
  isUpdating,
  isDeleting,
  isDeletePending,
  updateError,
  onEditNameChange,
  onEditPositionChange,
  onEditPlayer,
  onUpdatePlayer,
  onDeletePlayer,
  onCancelEdit,
}: PlayerCardProps) {
  return (
    <div>
      {isEditing ? (
        <>
          <input
            aria-label="Player name"
            value={editName}
            disabled={isUpdating}
            onChange={(e) => onEditNameChange(e.target.value)}
          />
          <input
            aria-label="Player position"
            value={editPosition}
            disabled={isUpdating}
            onChange={(e) => onEditPositionChange(e.target.value)}
          />
          <button
            type="button"
            disabled={isUpdating}
            onClick={() => onUpdatePlayer(player.id)}
          >
            {isUpdating ? "Saving..." : "Save"}
          </button>
          <button type="button" disabled={isUpdating} onClick={onCancelEdit}>
            Cancel
          </button>
          {updateError && <p role="alert">{updateError}</p>}
        </>
      ) : (
        <>
          <h3>{player.name}</h3>
          <p>Position: {player.position ?? "Not specified"}</p>
          <button
            type="button"
            disabled={isUpdating || isDeletePending}
            onClick={() => onEditPlayer(player)}
          >
            Edit Player
          </button>
          <button
            type="button"
            disabled={isUpdating || isDeletePending}
            onClick={() => onDeletePlayer(player.id)}
          >
            {isDeleting ? "Deleting..." : "Delete Player"}
          </button>
        </>
      )}
    </div>
  );
}

export default PlayerCard;
