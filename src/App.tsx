import { usePlayers } from "./hooks/usePlayers";
import CreatePlayerForm from "./components/CreatePlayerForm";
import PlayerList from "./components/PlayerList";
import "./App.css";

function App() {
  const {
    players,
    loading,
    error,
    newPlayerName,
    setNewPlayerName,
    position,
    setPosition,
    isSubmitting,
    createError,
    handleCreatePlayer,
    editPlayerId,
    editName,
    setEditName,
    editPosition,
    setEditPosition,
    updateError,
    isUpdating,
    handleEditPlayer,
    handleUpdatePlayer,
    handleCancelEdit,
    deletePlayerId,
    deleteError,
    handleDeletePlayer,
  } = usePlayers();

  return (
    <main>
      <h1>Basketball Development Tracker</h1>
      <CreatePlayerForm
        name={newPlayerName}
        position={position}
        isSubmitting={isSubmitting}
        createError={createError}
        onNameChange={setNewPlayerName}
        onPositionChange={setPosition}
        onSubmit={handleCreatePlayer}
      />
      <PlayerList
        players={players}
        loading={loading}
        error={error}
        deleteError={deleteError}
        updateError={updateError}
        editPlayerId={editPlayerId}
        editName={editName}
        editPosition={editPosition}
        isUpdating={isUpdating}
        deletePlayerId={deletePlayerId}
        onEditNameChange={setEditName}
        onEditPositionChange={setEditPosition}
        onEditPlayer={handleEditPlayer}
        onUpdatePlayer={handleUpdatePlayer}
        onDeletePlayer={handleDeletePlayer}
        onCancelEdit={handleCancelEdit}
      />
    </main>
  );
}

export default App;
