import useSWR from 'swr';
import { fetchJson } from './fetcher';

const fetcher = (url: string) => fetchJson(url);

export function useSBG() {
    const { data, error, mutate } = useSWR('/api/sbg', fetcher);
    return {
        sbg: data,
        isLoading: !error && !data,
        isError: error,
        mutate,
    };
}
