
import React, { useState } from 'react';
import Card from '../components/Card';

interface LoginPageProps {
    onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        // Simple mock authentication for email or phone
        if (
            (identifier === 'test@example.com' || identifier === '+1234567890') &&
            password === 'password'
        ) {
            onLogin();
        } else {
            setError('Invalid credentials. Use the demo credentials provided below.');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-slate-100 dark:bg-slate-900 p-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                     <h1 className="text-4xl font-bold text-sky-600 dark:text-sky-400">EduSpark AI</h1>
                     <p className="text-slate-500 dark:text-slate-400 mt-2">Welcome! Please log in to continue.</p>
                </div>
                <Card className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="identifier" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                                Email or Phone Number
                            </label>
                            <div className="mt-1">
                                <input
                                    id="identifier"
                                    name="identifier"
                                    type="text"
                                    autoComplete="username"
                                    required
                                    value={identifier}
                                    onChange={(e) => setIdentifier(e.target.value)}
                                    className="w-full p-3 bg-slate-100 dark:bg-slate-700 rounded-lg border border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 dark:text-slate-100"
                                    placeholder="e.g., test@example.com or +1234567890"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="password"  className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                                Password
                            </label>
                            <div className="mt-1">
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full p-3 bg-slate-100 dark:bg-slate-700 rounded-lg border border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 dark:text-slate-100"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>
                        
                        {error && (
                            <div className="p-3 bg-red-100 dark:bg-red-900/40 border border-red-300 dark:border-red-600 text-red-700 dark:text-red-300 rounded-md text-sm">
                                <p>{error}</p>
                            </div>
                        )}

                        <div>
                            <button
                                type="submit"
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 disabled:opacity-50"
                            >
                                Sign in
                            </button>
                        </div>
                    </form>
                    <div className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400 space-y-1">
                        <p>Demo credentials:</p>
                        <p>Email: <span className="font-medium text-slate-700 dark:text-slate-300">test@example.com</span></p>
                        <p>Phone: <span className="font-medium text-slate-700 dark:text-slate-300">+1234567890</span></p>
                        <p>Password: <span className="font-medium text-slate-700 dark:text-slate-300">password</span></p>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default LoginPage;