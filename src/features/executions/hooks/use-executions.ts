import { useTRPC } from "@/trpc/client"
import { useSuspenseQuery } from "@tanstack/react-query";
import { useExecutionsParams } from "./use-executions-params";

// Hook to fetch all executions using suspense
export const useSuspenseExecutions = () => {
    const trpc = useTRPC();
    const [params] = useExecutionsParams();

    // Fetching all the workflows using Suspense -> hence need to be wrapped in a proper HydrationBoundary
    return useSuspenseQuery(trpc.executions.getMany.queryOptions(params));
};

// Hook to fetch a single credential using suspense
export const useSuspenseExecution = (id: string) => {
    const trpc = useTRPC();
    return useSuspenseQuery(trpc.executions.getOne.queryOptions({id}));
};