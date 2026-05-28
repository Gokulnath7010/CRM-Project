import {
    useEffect,
    useState,
} from "react";

import api from "../../api/axios";

import "../../styles/ActivityPage.css";

function ActivityPage() {

    const [activities, setActivities] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    useEffect(() => {

        fetchActivities();

    }, []);

    const fetchActivities =
        async () => {

        try {

            const response =
                await api.get(
                    "/activity/"
                );

            setActivities(
                response.data
            );

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);
        }
    };

    return (

        <div className="activity-page">

            <div className="activity-header">

                <h1>
                    Activity Timeline
                </h1>

                <p>
                    Monitor all CRM system activities
                </p>

            </div>

            {

                loading

                ? (

                    <div className="activity-loading">

                        Loading activities...

                    </div>
                )

                : (

                    <div className="activity-grid">

                        {

                            activities.length > 0

                            ? (

                                activities.map(

                                    (activity) => (

                                        <div

                                            className="activity-card"

                                            key={activity.id}
                                        >

                                            <div className="activity-card-top">

                                                <div className="activity-badge">

                                                    {
                                                        activity.activity_type
                                                    }

                                                </div>

                                                <span className="activity-date">

                                                    {

                                                        new Date(

                                                            activity.created_at
                                                        ).toLocaleString()
                                                    }

                                                </span>

                                            </div>

                                            <h2>
                                                {activity.title}
                                            </h2>

                                            <p>
                                                {activity.description}
                                            </p>

                                            <div className="activity-footer">

                                                <span>

                                                    by {

                                                        activity.username
                                                    }

                                                </span>

                                            </div>

                                        </div>
                                    )
                                )
                            )

                            : (

                                <div className="no-activities">

                                    No activities found

                                </div>
                            )
                        }

                    </div>
                )
            }

        </div>
    );
}

export default ActivityPage;