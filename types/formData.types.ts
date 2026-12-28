export interface FormUserData {

    username: string;
    password: string;
    email: string;
    phoneNumber: string;
    message: string;

}

export interface FormTestData {

    validUsers: FormUserData[];
    invalidUser: FormUserData;

}