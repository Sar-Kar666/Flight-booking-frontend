'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createBooking } from '@/lib/api';
import type { Flight } from '@/types';
import { ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function TravellerPage() {
    const router = useRouter();

    const [flight, setFlight] = useState<Flight | null>(null);
    const [searchId, setSearchId] = useState<string | null>(null);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [dob, setDob] = useState('');
    const [gender, setGender] = useState('Male');
    const [passport, setPassport] = useState('');

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const storedFlight = sessionStorage.getItem('selectedFlight');
        const storedSearchId = sessionStorage.getItem('searchId');

        if (storedFlight && storedSearchId) {
            setFlight(JSON.parse(storedFlight));
            setSearchId(storedSearchId);
        } else {
            router.push('/flights');
        }
    }, [router]);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!searchId || !flight) return;

        setLoading(true);
        setError(null);

        try {
            const data = await createBooking(searchId, { name, email, phone, dob, gender, passport });

            if (data.bookingId) {
                sessionStorage.setItem('booking', JSON.stringify({
                    bookingId: data.bookingId,
                    flight,
                    passenger: { name, email, phone, dob, gender, passport },
                    totalPrice: flight.price,
                }));
                router.push('/confirmation');
            } else {
                setError(data.message || 'Booking failed');
            }
        } catch (err) {
            setError('Failed to create booking');
        }

        setLoading(false);
    }

    if (!flight) {
        return <div className="p-8 text-center">Loading...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
            <div className="max-w-2xl mx-auto">
                <Link href="/flights" className="inline-flex items-center gap-2 text-blue-600 mb-6">
                    <ArrowLeft className="w-4 h-4" />
                    Back to Search
                </Link>

                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                    Complete Your Booking
                </h1>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6">
                    <h2 className="font-bold text-lg mb-4 dark:text-white">Flight Summary</h2>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <p className="text-gray-500">From</p>
                            <p className="font-bold dark:text-white">{flight.from}</p>
                        </div>
                        <div>
                            <p className="text-gray-500">To</p>
                            <p className="font-bold dark:text-white">{flight.to}</p>
                        </div>
                        <div>
                            <p className="text-gray-500">Airline</p>
                            <p className="font-bold dark:text-white">{flight.airline}</p>
                        </div>
                        <div>
                            <p className="text-gray-500">Price</p>
                            <p className="font-bold text-blue-600">₹{flight.price.toLocaleString('en-IN')}</p>
                        </div>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <h2 className="font-bold text-lg mb-4 dark:text-white">Passenger Details</h2>

                    {error && (
                        <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>
                    )}

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Full Name *
                            </label>
                            <input
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:text-white"
                                placeholder="John Doe"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Email *
                            </label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:text-white"
                                placeholder="john@example.com"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Phone *
                            </label>
                            <input
                                type="tel"
                                required
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:text-white"
                                placeholder="1234567890"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Date of Birth *
                                </label>
                                <input
                                    type="date"
                                    required
                                    value={dob}
                                    onChange={(e) => setDob(e.target.value)}
                                    className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:text-white"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Gender *
                                </label>
                                <select
                                    required
                                    value={gender}
                                    onChange={(e) => setGender(e.target.value)}
                                    className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:text-white"
                                >
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Passport Number (Optional)
                            </label>
                            <input
                                type="text"
                                value={passport}
                                onChange={(e) => setPassport(e.target.value)}
                                className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:text-white"
                                placeholder="A1234567"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center justify-center gap-2"
                        >
                            {loading && <Loader2 className="w-5 h-5 animate-spin" />}
                            Confirm Booking
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
