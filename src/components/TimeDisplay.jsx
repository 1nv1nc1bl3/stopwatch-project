function TimeDisplay({ time }) {
    return (
        <div className='text-xl font-semibold py-3'>
            <span>{('0' + Math.floor((time / 60000) % 60)).slice(-2)}:</span>
            <span>{('0' + Math.floor((time / 1000) % 60)).slice(-2)}:</span>
            <span>{('0' + ((time / 10) % 100)).slice(-2)}</span>
        </div>
    );
}
export default TimeDisplay;
