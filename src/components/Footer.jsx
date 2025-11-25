import profile from "../assets/profile.jpg";

export default function Home() {
  return (
    <div>
      <h1>Welcome to my Portfolio</h1>
      <img src={profile} alt="Profile" width="200" />
    </div>
  );
}
