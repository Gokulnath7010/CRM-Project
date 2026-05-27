export const getRole = () => {

    return localStorage.getItem(
        "role"
    );
};

export const isSuperAdmin = () => {

    return getRole() ===
        "SUPERADMIN";
};

export const isHR = () => {

    return getRole() === "HR";
};

export const isManager = () => {

    return getRole() ===
        "MANAGER";
};

export const isSales = () => {

    return getRole() ===
        "SALES";
};