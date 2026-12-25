import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const ScrollToTop = () => {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        // Agar hash link hai (#features wagera) to scroll mat roko
        if (hash) return;
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, [pathname, hash]);

    return null;
};