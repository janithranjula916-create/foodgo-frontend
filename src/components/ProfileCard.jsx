import { UserRound } from "lucide-react";

function ProfileCard({ userName, userEmail, userRole, userId }) {
    return (
        <div className="profile-card">
            <div className="profile-icon">
                <UserRound size={34} />
            </div>

            <div className="profile-info">
                <h3>{userName}</h3>
                <p>{userEmail}</p>
                <span>{userRole.replace("_", " ")}</span>
                <small>User ID: {userId}</small>
            </div>
        </div>
    );
}

export default ProfileCard;