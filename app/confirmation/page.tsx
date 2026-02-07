'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { Booking } from '@/types';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function ConfirmationPage() {
    const router = useRouter();
    const [booking, setBooking] = useState<Booking | null>(null);

    useEffect(() => {
        const storedBooking = sessionStorage.getItem('booking');

        if (storedBooking) {
            setBooking(JSON.parse(storedBooking));
        } else {
            router.push('/flights');
        }
    }, [router]);

    const handleExit = () => {
        sessionStorage.removeItem('selectedFlight');
        sessionStorage.removeItem('searchId');
        sessionStorage.removeItem('booking');
        router.push('/flights');
    };

    if (!booking) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
            <div className="max-w-xl mx-auto">
                <div className="bg-green-50 dark:bg-green-900 border-2 border-green-500 rounded-lg p-8 text-center mb-6">
                    <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                    <h1 className="text-3xl font-bold text-green-900 dark:text-green-100 mb-2">
                        Booking Confirmed!
                    </h1>
                    <p className="text-green-700 dark:text-green-300">
                        Your flight has been booked successfully
                    </p>
                    <div className="mt-4 p-4 bg-white dark:bg-gray-800 rounded-lg inline-block shadow-sm">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Booking ID</p>
                        <p className="text-2xl font-mono font-bold dark:text-white text-blue-600">
                            {booking.bookingId}
                        </p>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6">
                    <h2 className="font-bold text-lg mb-4 dark:text-white border-b pb-2">Flight Details</h2>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <p className="text-gray-500 dark:text-gray-400">From</p>
                            <p className="font-bold text-lg dark:text-white">{booking.flight.from}</p>
                        </div>
                        <div>
                            <p className="text-gray-500 dark:text-gray-400">To</p>
                            <p className="font-bold text-lg dark:text-white">{booking.flight.to}</p>
                        </div>
                        <div>
                            <p className="text-gray-500 dark:text-gray-400">Airline</p>
                            <p className="font-bold dark:text-white">{booking.flight.airline}</p>
                        </div>
                        <div>
                            <p className="text-gray-500 dark:text-gray-400">Flight</p>
                            <p className="font-bold dark:text-white">{booking.flight.flightNumber}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6">
                    <h2 className="font-bold text-lg mb-4 dark:text-white border-b pb-2">Passenger Details</h2>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="col-span-2">
                            <p className="text-gray-500 dark:text-gray-400">Name</p>
                            <p className="font-bold text-lg dark:text-white">{booking.passenger.name}</p>
                        </div>
                        <div>
                            <p className="text-gray-500 dark:text-gray-400">Email</p>
                            <p className="font-semibold dark:text-white">{booking.passenger.email}</p>
                        </div>
                        <div>
                            <p className="text-gray-500 dark:text-gray-400">Phone</p>
                            <p className="font-semibold dark:text-white">{booking.passenger.phone}</p>
                        </div>
                        <div>
                            <p className="text-gray-500 dark:text-gray-400">Date of Birth</p>
                            <p className="font-semibold dark:text-white">{booking.passenger.dob}</p>
                        </div>
                        <div>
                            <p className="text-gray-500 dark:text-gray-400">Gender</p>
                            <p className="font-semibold dark:text-white capitalize">{booking.passenger.gender}</p>
                        </div>
                        {booking.passenger.passport && (
                            <div className="col-span-2">
                                <p className="text-gray-500 dark:text-gray-400">Passport Number</p>
                                <p className="font-semibold dark:text-white font-mono">{booking.passenger.passport}</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
                    <div className="flex justify-between items-center">
                        <span className="font-bold text-lg dark:text-white">Total Amount Paid</span>
                        <span className="text-3xl font-bold text-blue-600">
                            ₹{booking.totalPrice.toLocaleString('en-IN')}
                        </span>
                    </div>
                </div>

                <div className="text-center">
                    <button
                        onClick={handleExit}
                        className="inline-block px-8 py-4 bg-gray-900 hover:bg-gray-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-bold rounded-lg shadow-lg transition-transform hover:scale-105"
                    >
                        Book Another Flight
                    </button>
                </div>
            </div>
        </div>
    );
}
