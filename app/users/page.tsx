"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchUsers } from "@/lib/api";

export default function UsersPage() {
  const {data, isLoading, isError, error} =  useQuery({
      queryKey:["users"],
      queryFn:fetchUsers
  })
  if(isLoading) return <p>Loading...</p>
  if(isError) return <p>Error:{(error as Error).message}</p>

  return (
    <>
      {data.map((user: any) => (
        <li key={user.id}>{user.name}</li>
      ))}
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Vero ipsam
        tenetur corporis deleniti totam consequuntur sint explicabo accusamus
        ipsa fugit repellat, voluptatibus dolores mollitia excepturi magni,
        expedita, animi incidunt esse.
      </p>
    </>
  );
}
