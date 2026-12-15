'use client';

import { useRef } from 'react';
import useDecklistForm from '@/hooks/useDecklistForm';
import useDecklistPdf from '@/hooks/useDecklistPdf';
import CompetitorDetails from '@/components/Forms/Decklist/CompetitorDetails';
import PlatformIntegration from '@/components/Forms/Decklist/PlatformIntegration';
import DeckEditor from '@/components/Forms/Decklist/DeckEditor';
import ExportPanel from '@/components/Forms/Decklist/ExportPanel';

const DeckListForm = () => {
    const form = useRef<HTMLFormElement>(null);
    const { copyPlaintext, format, fullName, handleChange, isMainboardValid, isSideboardValid, loadSample, mainboardCount, playerId, resetFields, setFormat, setPlayerId, sideboardCount, toSend } = useDecklistForm();
    const { errorMessage, generatePdf, showButton, showError } = useDecklistPdf();

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        await generatePdf(toSend);
    };

    return (
        <form ref={form} onSubmit={onSubmit} autoComplete="off">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg mb-space-xl">
                <section className="lg:col-span-5 flex flex-col gap-space-md">
                    <CompetitorDetails
                        format           = {format}
                        onFieldChange    = {handleChange}
                        onFormatChange   = {setFormat}
                        onPlayerIdChange = {setPlayerId}
                        playerId         = {playerId}
                        values           = {toSend}
                    />

                    <PlatformIntegration
                        onLoadSample = {loadSample}
                        onReset      = {resetFields}
                    />
                </section>

                <DeckEditor
                    isMainboardValid = {isMainboardValid}
                    isSideboardValid = {isSideboardValid}
                    mainboard        = {toSend.mainboard}
                    mainboardCount   = {mainboardCount}
                    onChange         = {handleChange}
                    sideboard        = {toSend.sideboard}
                    sideboardCount   = {sideboardCount}
                />
            </div>

            <ExportPanel
                deckName         = {toSend.deckName}
                errorMessage     = {errorMessage}
                event            = {toSend.event}
                format           = {format}
                fullName         = {fullName}
                isMainboardValid = {isMainboardValid}
                isSideboardValid = {isSideboardValid}
                mainboardCount   = {mainboardCount}
                onCopyPlaintext  = {copyPlaintext}
                playerId         = {playerId}
                showButton       = {showButton}
                showError        = {showError}
                sideboardCount   = {sideboardCount}
            />
        </form>
    );
};

export default DeckListForm;