export interface LoginRequest {
    email: string;
    password: string;
}

export interface Auth {
    user_id: number,
    access_token: string;
    token_type?: string;
}