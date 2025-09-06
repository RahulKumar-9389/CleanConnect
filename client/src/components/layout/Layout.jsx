import { Helmet } from 'react-helmet-async';
import { Toaster } from 'react-hot-toast';
import Header from './Header';
import MobileMenu from '../MobileMenu';

const Layout = ({ title, description, children }) => {
    return (
        <div className="layout">
            <Helmet>
                <title>{title ? `${title} | CleanConnect` : `CleanConnect`}</title>
                <meta name="description" content={description || 'Report and resolve waste issues in your city.'} />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta property="og:title" content={title || 'Clean Connect'} />
                <meta property="og:description" content={description || 'Community waste management tool.'} />
                <meta property="og:type" content="website" />
            </Helmet>

            <Toaster position="top-right" containerClassName='toast' />
            <MobileMenu />
            <Header />
            <main>
                {children}
            </main>
        </div>
    );
};

export default Layout;