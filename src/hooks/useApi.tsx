import axios, { AxiosResponse } from 'axios';

const headers = {
    'Content-Type'                 : 'application/json',
    'Access-Control-Allow-Origin'  : '*',
    'Access-Control-Allow-Headers' : 'Content-Type',
    'Access-Control-Allow-Methods' : '*',
}

export function getAxiosEndpoint<T = unknown>(endpoint: string): Promise<AxiosResponse<T>> {
    return axios.get(
        endpoint,
        { headers: headers }
    );
}

const cachedRequests = new Map<string, Promise<AxiosResponse<unknown>>>();

export function getCachedAxiosEndpoint<T = unknown>(endpoint: string): Promise<AxiosResponse<T>> {
    if (!cachedRequests.has(endpoint)) {
        const request = getAxiosEndpoint<T>(endpoint);

        request.catch(() => {
            cachedRequests.delete(endpoint);
        });

        cachedRequests.set(endpoint, request as Promise<AxiosResponse<unknown>>);
    }

    return cachedRequests.get(endpoint) as Promise<AxiosResponse<T>>;
}

export function addUrlPaginationParams (endpoint: string, numItems: number, currentPage: number): string {
    const url        = new URL(endpoint);
    const pagination = url.searchParams;

    pagination.set('limit', numItems.toString());
    pagination.set('page', currentPage.toString());

    return url.toString();
}

export function replaceUrlIdParam (endpoint: string, value: string): string {
    return endpoint.replace('{id}', value)
}