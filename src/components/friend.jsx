const Friend = ({ friends }) => {
    return (
        <>
            {friends.map((img, index) => (
                <img
                    key={index}
                    className="col-sm-4 p-1"
                    src={img}
                    alt="Friend"
                />
            ))}
        </>
    )
}

export default Friend;