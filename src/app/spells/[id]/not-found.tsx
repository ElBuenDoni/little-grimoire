import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h2>Spell Not Found</h2>
      <p>Could not find requested spell</p>
      <Link href="/">Return Home</Link>
    </div>
  );
}
