function DashboardCard({ icon, title, text, onClick }) {
    return (
        <div className="card" onClick={onClick}>
            <div className="card-icon">{icon}</div>
            <h3>{title}</h3>
            <p>{text}</p>
        </div>
    );
}

export default DashboardCard;