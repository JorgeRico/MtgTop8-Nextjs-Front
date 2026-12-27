"use client"

import PastLeaguesComponent from "@/components/Pages/Home/Events/Past/List";
import { endpoints } from "@/endpoints";
import { useEffect, useRef, useState } from "react";
import { getAxiosEndpoint, addUrlPaginationParams } from '@/hooks/useApi';
import { LeagueType, PastLeagues } from "@/types/schemas/league";
import PastEventsFooter from '@/components/Pages/Home/Events/Past/Footer';
import PastEventsHeader from '@/components/Pages/Home/Events/Past/Header';
import { fakePastLeagues } from '@/fakeData/fakeLeagues';
import { MIN_LOADING_MS } from '@/types/schemas/stats';

const PastEvents = ({title} : {title: string}) => {
    const [ pastLeagues, setPastLeagues ]           = useState<LeagueType[]>([]);
    const [ isLoading, setIsLoading ]               = useState<boolean>(true);
    const [ totalPastLeagues, setTotalPastLeagues ] = useState<number>(0);
    const numItems : number                         = 5;
    const [ currentPage, setCurrentPage ]           = useState<number>(1);
    const requestRef                                = useRef<Promise<PastLeagues> | null>(null);
    const requestKeyRef                             = useRef<string>("");

    useEffect(() => {
        let active = true;
        const startedAt = Date.now();
        const requestKey = `${numItems}:${currentPage}`;

        async function apiCallPast(): Promise<void> {
            setIsLoading(true);
            setPastLeagues([]);

            try {
                if (!requestRef.current || requestKeyRef.current !== requestKey) {
                    requestKeyRef.current = requestKey;
                    requestRef.current = getAxiosEndpoint<PastLeagues>(
                        addUrlPaginationParams(endpoints.API_LEAGUE_PAST, numItems, currentPage)
                    ).then((response) => response.data);
                }

                const data = await requestRef.current;
                if (!active) return;
                setPastLeagues(data.leagues);
                setTotalPastLeagues(data.total)
            } catch (err) {
                if (requestKeyRef.current === requestKey) {
                    requestRef.current = null;
                }
                if (!active) return;
                console.log(err);
                console.log('Error')
            } finally {
                if (!active) return;
                const remaining = Math.max(0, MIN_LOADING_MS - (Date.now() - startedAt));
                if (remaining > 0) {
                    await new Promise<void>((resolve) => setTimeout(resolve, remaining));
                }
                if (active) {
                    setIsLoading(false);
                }
            }
        }

        apiCallPast();

        return () => {
            active = false;
        };
    }, [currentPage]);

    return (
        <>
            <main>
                <section className="flex flex-col gap-space-lg" aria-labelledby="past-leagues-title">
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-4">
                            <PastEventsHeader
                                title            = {title}
                                totalPastLeagues = {totalPastLeagues} 
                                numItems         = {numItems} 
                                currentPage      = {currentPage} 
                                setCurrentPage   = {setCurrentPage}
                                isLoading        = {false}
                            />
                            <PastLeaguesComponent leagues={isLoading ? fakePastLeagues : pastLeagues} isBlured={isLoading}></PastLeaguesComponent>
                        </div>
                        <PastEventsFooter></PastEventsFooter>
                    </div>
                </section>
            </main>
        </>
    );
}

export default PastEvents;
