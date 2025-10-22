"use client"

import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery } from "@tanstack/react-query";

export const Client = () => { 
    const trpc = useTRPC();
    const { data: users } = useSuspenseQuery(trpc.getUsers.queryOptions());
    return (
        <div className="p-4 rounded-2xl shadow-md bg-yellow-100">{JSON.stringify(users)}</div>
    )
};