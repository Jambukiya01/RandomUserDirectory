import React from "react";


export const navigationRef = React.createRef<any>();

export const navigate = (name: string, params?: any) => {
    navigationRef.current?.navigate(name, params);
}

export const goBack = () => {
    navigationRef.current?.goBack();
}

export const getCurrentRoute = () => {
    return navigationRef.current?.getCurrentRoute();
}

export const reset = (name: string, params?: any) => {
    navigationRef.current?.reset({
        index: 0,
        routes: [{ name: name, params: params }],
    });
}

export const push = (name: string, params?: any) => {
    navigationRef.current?.dispatch(
        StackActions.push(name, params)
    );
}