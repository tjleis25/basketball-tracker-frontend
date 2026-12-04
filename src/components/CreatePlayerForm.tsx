interface CreatePlayerFormProps {
  name: string;
  position: string;
  isSubmitting: boolean;
  createError: string | null;
  onNameChange: (name: string) => void;
  onPositionChange: (position: string) => void;
  onSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
}

function CreatePlayerForm({
  name,
  position,
  isSubmitting,
  createError,
  onNameChange,
  onPositionChange,
  onSubmit,
}: CreatePlayerFormProps) {
  return (
    <>
      <h2>Add New Player</h2>
      <form onSubmit={onSubmit}>
        <div>
          <label htmlFor="name"> Player Name</label>
          <input
            id="name"
            type="text"
            value={name}
            disabled={isSubmitting} // Disable input when submitting
            onChange={(e) => onNameChange(e.target.value)}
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
            onChange={(e) => onPositionChange(e.target.value)}
          />
        </div>
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating Player..." : "Create Player"}
        </button>
      </form>
      {createError && <p role="alert">{createError}</p>}
    </>
  );
}

export default CreatePlayerForm;
