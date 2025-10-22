
import { caller } from "@/trpc/server"
import { Client } from "./client";
import { trpc, getQueryClient } from "@/trpc/server";
import { dehydrate, hydrate, HydrationBoundary } from "@tanstack/react-query";
import { Suspense } from "react";

const Page = async () => {
  const queryClient = getQueryClient();

  void queryClient.prefetchQuery(trpc.getUsers.queryOptions())

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <HydrationBoundary state={dehydrate(queryClient)}>
        <Suspense fallback={<div className="text-2xl font-bold text-center text-gray-500 animate-pulse">Loading...</div>}>
          <Client />
        </Suspense>
      </HydrationBoundary>
    </div>
  );
}

export default Page;