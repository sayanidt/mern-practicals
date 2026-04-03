import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ProfileData = () => {
    const [profiles, setProfiles] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetching 6 placeholder GitHub profiles for the requirement
        axios.get('https://api.github.com/users?per_page=6')
            .then(res => {
                setProfiles(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching profiles", err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="loader">Loading Profiles...</div>;

    return (
        <div className="profile-container">
            <h2 className="section-title">GitHub Profiles (Grid Cards)</h2>
            <div className="grid-layout">
                {profiles.map(profile => (
                    <div className="card glass-effect" key={profile.id}>
                        <img src={profile.avatar_url} alt={profile.login} className="card-image" />
                        <div className="card-content">
                            <h3>{profile.login}</h3>
                            <a href={profile.html_url} target="_blank" rel="noreferrer" className="btn primary-btn">View Profile</a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProfileData;
