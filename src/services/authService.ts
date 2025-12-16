// import axiosInstance from '../core/axios/axiosInstance';
// import { auth } from '../global/endpoints';
import type { User } from '../core/models/User';
import { mockCredentials, mockUser } from '../core/mocks/mockData';

export function login(email: string, password: string): Promise<User> {
    return new Promise((resolve, reject) => {
        // Simulate a network delay
        setTimeout(() => {
            if (email === mockCredentials.email && password === mockCredentials.password) {
                const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
                const payload = btoa(JSON.stringify({
                    username: mockUser.username,
                    email: mockUser.email,
                    roles: [mockUser.role],
                    // Set token to expire in 24 hours
                    exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24),
                }));
                const signature = btoa('dummy_signature');
                const token = `${header}.${payload}.${signature}`;

                localStorage.setItem('token', token);

                resolve(mockUser);
            } else {
                reject(new Error('Invalid credentials'));
            }
        }, 500);
    });
}