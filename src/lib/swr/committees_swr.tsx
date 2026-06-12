import useSWR from 'swr';
import { fetchJson } from './fetcher';

const fetcher = (url: string) => fetchJson(url);

export function useCommittees() {
    const { data, error, mutate } = useSWR('/api/committees', fetcher);
    return {
        committees: data,
        isLoading: !error && !data,
        isError: error,
        mutate,
    };
}

export function useCommittee(id: string) {
    const { data, error, mutate } = useSWR(`/api/committees/${id}`, fetcher);
    return {
        committee: data,
        isLoading: !error && !data,
        isError: error,
        mutate,
    };
}
