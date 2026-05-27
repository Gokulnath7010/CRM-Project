export const getUserRole = () => {

    return localStorage.getItem(
        "role"
    );
};

export const hasPermission = (

    allowedRoles

) => {

    const role =
        getUserRole();

    return allowedRoles.includes(
        role
    );
};