import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";
import getUserProfile from "@/libs/getUserProfile";
import { TextField, Select, MenuItem, Button } from "@mui/material";
import DateReserve from "@/components/DateReserve";

export default async function BookingPage() {
  const session = await getServerSession(authOptions);
  let profile = null;

  if (session?.user?.token) {
    profile = await getUserProfile(session.user.token);
  }

  return (
    <main className="p-10 mt-[50px]">
      {profile && (
        <div className="mb-6 p-4 bg-gray-100 rounded">
          <p><strong>Name:</strong> {profile.data.name}</p>
          <p><strong>Email:</strong> {profile.data.email}</p>
          <p><strong>Tel.:</strong> {profile.data.tel}</p>
          <p><strong>Member Since:</strong> {new Date(profile.data.createdAt).toString()}</p>
        </div>
      )}
      <form className="flex flex-col gap-4">
        <TextField
          name="Name-Lastname"
          label="Name-Lastname"
          variant="standard"
        />

        <TextField
          name="Contact-Number"
          label="Contact-Number"
          variant="standard"
        />

        <Select id="venue" defaultValue="Bloom">
          <MenuItem value="Bloom">The Bloom Pavilion</MenuItem>

          <MenuItem value="Spark">Spark Space</MenuItem>

          <MenuItem value="GrandTable">The Grand Table</MenuItem>
        </Select>

        <DateReserve />

        <Button name="Book Venue">Book Venue</Button>
      </form>
    </main>
  );
}