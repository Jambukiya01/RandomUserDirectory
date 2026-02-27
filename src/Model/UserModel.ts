export type User = {
    login: { uuid: string };
    name: { title: string; first: string; last: string };
    email: string;
    phone: string;
    cell: string;
    gender: string;
    dob: { age: number };
    location: {
        city: string;
        state: string;
        country: string;
    };
    picture: {
        large: string;
    };
};
