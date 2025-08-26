export interface CreateUserRequest {
    name: string;
    email: string;
    workEmail: string;
    password: string;
}

export interface GetUserRequest {
    id: number;
}

export interface UserResponse {
    id: number;
    name: string;
    email: string;
    workEmail: string;
    password: string;
}
