function Buttons({ running, setRunning, setTime }) {
    return (
        <div className='w-1/3 max-w-sm flex flex-row justify-evenly py-3'>
            {running ? (
                <button
                    className='border rounded-lg py-1 px-3'
                    onClick={() => {
                        setRunning(false);
                    }}
                >
                    Stop
                </button>
            ) : (
                <button
                    className='border rounded-lg py-1 px-3'
                    onClick={() => {
                        setRunning(true);
                    }}
                >
                    Start
                </button>
            )}

            <button
                className='border rounded-lg py-1 px-3'
                onClick={() => {
                    setTime(0);
                }}
            >
                Reset
            </button>
        </div>
    );
}
export default Buttons;
