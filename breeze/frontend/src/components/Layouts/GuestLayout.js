import Head from 'next/head'
import FullPageLoader from '@/components/FullPageLoader'

const GuestLayout = ({ auth, children }) => {

    if(auth.isLoadingPage) {
        return <FullPageLoader />
    } else {
        return (
            <div>
                <Head>
                    <title>Laravel</title>
                </Head>

                <div className="font-sans text-gray-900 antialiased">
                    {children}
                </div>
            </div>
        )
    }
}

export default GuestLayout
