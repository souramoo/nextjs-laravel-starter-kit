import { PulseLoader } from 'react-spinners'

const FullPageLoader = () => (
    <div
        style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgb(243 244 246)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
        }}>
        <PulseLoader color="#a0aaae" size={15} />
    </div>
)

export default FullPageLoader
