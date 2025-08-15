import { useEffect, useState } from "react";
import { getCurrentUser, updateCurrentUser } from "../api/users";
import { User } from "../types";

export default function ProfilePage() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    getCurrentUser().then((user) => {
      setCurrentUser(user);
      setName(user.name ?? "");
      setAddress(user.address ?? "");
      setPhone(user.phone ?? "");
    });
  }, []);

  async function onSave(event: React.FormEvent) {
    event.preventDefault();
    const updated = await updateCurrentUser({ name, address, phone });
    setCurrentUser(updated);
    alert("Saved");
  }

  if (!currentUser) return <div>Loading…</div>;

  return (
    <div className="profileDiv">
      <h2 className="profileH2">Profile</h2>
      <div className="profileEmailDiv">
        <b className="profileEmail">Email:</b> {currentUser.email}
      </div>
      <form onSubmit={onSave} className="profileForms">
        <input
          placeholder="name"
          value={name}
          className="profileInput"
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="address"
          value={address}
          className="profileInput"
          onChange={(e) => setAddress(e.target.value)}
        />
        <input
          placeholder="phone"
          value={phone}
          className="profileInput"
          onChange={(e) => setPhone(e.target.value)}
        />
        <button type="submit" className="profileSubmitButton">
          Save
        </button>
      </form>
    </div>
  );
}
