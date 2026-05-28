export const getUserRole = () => {

    const user =
        JSON.parse(
            localStorage.getItem("user")
        );

    return user?.role;
};

export const hasPermission = (
    allowedRoles
) => {

    const role =
        getUserRole();

    if (
        role ===
        "SUPERADMIN"
    ) {

        return true;
    }

    return allowedRoles.includes(
        role
    );
};