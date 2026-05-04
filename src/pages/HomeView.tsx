

export default function HomeView() {
  return (
    <div>
      <h1>Welcome to GameVault</h1>
      <p>
        GameVault is a simple tracker for your favorite video games. Anyone can browse the 
        public library to see game details, genres, and ratings.
      </p>
      <p style={{ color: 'var(--muted)' }}>
        Want to contribute? <strong>Sign up or sign in</strong> to add new games to the database, 
        or edit and delete the entries you've created!
      </p>
    </div>
  );
}