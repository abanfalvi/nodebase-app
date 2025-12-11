import { useTRPC } from "@/trpc/client"
import { useMutation, useQuery, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { useCredentialsParams } from "./use-credentials-params";
import { CredentialType } from "@/generated/prisma/enums";

// Hook to fetch all credientals using suspense
export const useSuspenseCredentials = () => {
    const trpc = useTRPC();
    const [params] = useCredentialsParams();

    // Fetching all the workflows using Suspense -> hence need to be wrapped in a proper HydrationBoundary
    return useSuspenseQuery(trpc.credentials.getMany.queryOptions(params));
};

// Hook to create a new credential
export const useCreateCredential = () => {
    const queryClient = useQueryClient();
    const trpc = useTRPC();

    return useMutation(trpc.credentials.create.mutationOptions({
        onSuccess: (data) => {
            toast.success(`Credential "${data.name}" created`);
            queryClient.invalidateQueries(
                trpc.credentials.getMany.queryOptions({}), // so the new query is loaded immediately and we are validating for all of them
            );
        },
        onError: (error) => {
            toast.error(`Failed to create credential: ${error.message}`);
        }
    }))
};

// Hook to remove a credential
export const useRemoveCredential = () => {
    const trpc = useTRPC();
    const queryClient = useQueryClient();

    return useMutation(
        trpc.credentials.remove.mutationOptions({
            onSuccess: (data) => {
                toast.success(`Credential "${data.name}" removed`);
                queryClient.invalidateQueries(trpc.credentials.getMany.queryOptions({}));
                queryClient.invalidateQueries(
                    trpc.credentials.getOne.queryFilter({id: data.id}),
                );
            }
        })
    )
}

// Hook to fetch a single credential using suspense
export const useSuspenseCredential = (id: string) => {
    const trpc = useTRPC();
    return useSuspenseQuery(trpc.credentials.getOne.queryOptions({id}));
};

// Hook to update a credential
export const useUpdateCredential = () => {
    const queryClient = useQueryClient();
    const trpc = useTRPC();

    return useMutation(trpc.credentials.update.mutationOptions({
        onSuccess: (data) => {
            toast.success(`Credential "${data.name}" saved`);
            queryClient.invalidateQueries(
                trpc.credentials.getMany.queryOptions({}),
            );
            queryClient.invalidateQueries(
                trpc.credentials.getOne.queryOptions({id: data.id})
            );
        },
        onError: (error) => {
            toast.error(`Failed to save credential: ${error.message}`);
        }
    }))
};

// Hook to fetch credentials by type
export const useCredentiaslByType = (type: CredentialType) => {
    const trpc = useTRPC();
    // This will be used in a dialog and will not be prefetched, hence no SuspenseQuery
    return useQuery(trpc.credentials.getByType.queryOptions({type}));
};