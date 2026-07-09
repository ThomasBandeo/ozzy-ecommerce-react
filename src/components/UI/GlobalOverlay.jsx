import { useOverlay } from '../../context/OverlayContext';

function GlobalOverlay() {
    const { activeOverlay, closeOverlay } = useOverlay();

    if (!activeOverlay) return null;

    return (
        <div
        className='global-overlay'
        onClick={closeOverlay}
        />
    );
}

export default GlobalOverlay;