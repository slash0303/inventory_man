export interface InvWarningProps{
    warningItems: string[]
}

export const InvWarning = (props: InvWarningProps) => {
    return(
        <div className="itemWarningContainer">
            <div className="itemWarningTitle">{}</div>
        </div>
    );
}