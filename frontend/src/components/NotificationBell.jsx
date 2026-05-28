import {
    useEffect,
    useState,
} from "react";

import api from "../api/axios";

import "../styles/NotificationBell.css";

function NotificationBell() {

    const [notifications, setNotifications] =
        useState([]);

    const [open, setOpen] =
        useState(false);

    useEffect(() => {

        fetchNotifications();

    }, []);

    const fetchNotifications =
        async () => {

        try {

            const response =
                await api.get(
                    "/notifications/"
                );

            setNotifications(
                response.data
            );

        } catch (error) {

            console.log(error);
        }
    };

    const unreadCount =

        notifications.filter(

            (notification) =>

                !notification.is_read
        ).length;

    return (

        <div className="notification-wrapper">

            <button

                className="notification-bell"

                onClick={() =>
                    setOpen(!open)
                }
            >

                🔔

                {

                    unreadCount > 0 && (

                        <span className="notification-count">

                            {unreadCount}

                        </span>
                    )
                }

            </button>

            {

                open && (

                    <div className="notification-dropdown">

                        <h3>
                            Notifications
                        </h3>

                        {

                            notifications.length > 0

                            ? (

                                notifications.map(

                                    (notification) => (

                                        <div

                                            key={notification.id}

                                            className="notification-item"
                                        >

                                            <h4>

                                                {
                                                    notification.title
                                                }

                                            </h4>

                                            <p>

                                                {
                                                    notification.message
                                                }

                                            </p>

                                        </div>
                                    )
                                )
                            )

                            : (

                                <div className="empty-notifications">

                                    No notifications

                                </div>
                            )
                        }

                    </div>
                )
            }

        </div>
    );
}

export default NotificationBell;