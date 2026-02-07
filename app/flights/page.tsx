'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { searchFlights, selectFlight } from '@/lib/api';
import type { Flight } from '@/types';
import { Plane, Clock, Search, Loader2 } from 'lucide-react';

export default function FlightsPage() {
    const router = useRouter();

    const [from, setFrom] = useState('DEL');
    const [to, setTo] = useState('BLR');
    const [date, setDate] = useState('2026-01-31');
    const [tripType, setTripType] = useState('one-way');
    const [returnDate, setReturnDate] = useState('');
    const [passengers, setPassengers] = useState<number | ''>(1);

    const [flights, setFlights] = useState<Flight[]>([]);
    const [searchId, setSearchId] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [maxPrice, setMaxPrice] = useState(50000);
    const [stops, setStops] = useState<number[]>([]);
    const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);
    const [selectedTimeBlocks, setSelectedTimeBlocks] = useState<string[]>([]);

    const filteredFlights = flights.filter(flight => {
        const flightHour = new Date(flight.departureTime).getHours();
        const matchTime = selectedTimeBlocks.length === 0 || selectedTimeBlocks.some(block => {
            const [start, end] = block.split('-').map(Number);
            return flightHour >= start && flightHour < end;
        });
        const matchPrice = flight.price <= maxPrice;
        const matchStops = stops.length === 0 || stops.includes(flight.stops);
        const matchAirline = selectedAirlines.length === 0 || selectedAirlines.includes(flight.airline);
        return matchPrice && matchStops && matchAirline && matchTime;
    });

    async function handleSearch() {
        setLoading(true);
        setError(null);

        try {
            const data = await searchFlights(from, to, date, Number(passengers) || 1);

            if (data.success) {
                setFlights(data.flights);
                setSearchId(data.searchId);
            } else {
                setError(data.message || 'No flights found');
                setFlights([]);
            }
        } catch (err) {
            setError('Failed to search flights');
        }

        setLoading(false);
    }

    useEffect(() => {
        handleSearch();
    }, []);

    async function handleSelect(flight: Flight) {
        if (!searchId) return;

        setLoading(true);
        try {
            await selectFlight(searchId, flight.id);
            sessionStorage.setItem('selectedFlight', JSON.stringify(flight));
            sessionStorage.setItem('searchId', searchId);
            router.push('/traveller');
        } catch (err) {
            setError('Failed to select flight');
        }
        setLoading(false);
    }

    function formatDuration(mins: number) {
        return `${Math.floor(mins / 60)}h ${mins % 60}m`;
    }

    return (


        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                    Search Flights
                </h1>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
                    <div className="flex gap-4 mb-4 text-sm font-medium">
                        <label className="flex items-center gap-2 cursor-pointer dark:text-white">
                            <input
                                type="radio"
                                checked={tripType === 'one-way'}
                                onChange={() => setTripType('one-way')}
                                className="text-blue-600 focus:ring-blue-500"
                            />
                            One Way
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer dark:text-white">
                            <input
                                type="radio"
                                checked={tripType === 'round-trip'}
                                onChange={() => setTripType('round-trip')}
                                className="text-blue-600 focus:ring-blue-500"
                            />
                            Round Trip
                        </label>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">From</label>
                            <input
                                type="text"
                                value={from}
                                onChange={(e) => setFrom(e.target.value.toUpperCase())}
                                className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:text-white"
                                placeholder="DEL"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">To</label>
                            <input
                                type="text"
                                value={to}
                                onChange={(e) => setTo(e.target.value.toUpperCase())}
                                className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:text-white"
                                placeholder="BLR"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Depart</label>
                            <input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:text-white"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Travellers</label>
                            <input
                                type="number"
                                min="1"
                                max="9"
                                value={passengers}
                                onChange={(e) => {
                                    const val = e.target.value;
                                    if (val === '') {
                                        setPassengers('');
                                        return;
                                    }
                                    const num = parseInt(val);
                                    if (!isNaN(num) && num >= 1 && num <= 9) {
                                        setPassengers(num);
                                    }
                                }}
                                onBlur={() => {
                                    if (passengers === '' || Number(passengers) < 1) setPassengers(1);
                                }}
                                className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:text-white"
                            />
                        </div>
                        <div className="flex items-end">
                            <button
                                onClick={handleSearch}
                                disabled={loading}
                                className="w-full p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center justify-center gap-2"
                            >
                                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
                                Search
                            </button>
                        </div>
                    </div>
                </div>

                {error && (
                    <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-4">
                        {error}
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                            <h2 className="font-bold text-lg mb-4 dark:text-white">Filters</h2>

                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Max Price: ₹{maxPrice.toLocaleString('en-IN')}
                                </label>
                                <input
                                    type="range"
                                    min="0"
                                    max="50000"
                                    step="1000"
                                    value={maxPrice}
                                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                                />
                            </div>

                            <div className="mb-6">
                                <h3 className="font-medium text-gray-900 dark:text-white mb-2">Stops</h3>
                                <div className="space-y-2">
                                    {[0, 1, 2].map((stop) => (
                                        <label key={stop} className="flex items-center space-x-2 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={stops.includes(stop)}
                                                onChange={(e) => {
                                                    if (e.target.checked) setStops([...stops, stop]);
                                                    else setStops(stops.filter(s => s !== stop));
                                                }}
                                                className="rounded text-blue-600 focus:ring-blue-500"
                                            />
                                            <span className="text-gray-700 dark:text-gray-300">
                                                {stop === 0 ? 'Non-stop' : `${stop} Stop${stop > 1 ? 's' : ''}`}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="mb-6">
                                <h3 className="font-medium text-gray-900 dark:text-white mb-2">Departure Time</h3>
                                <div className="space-y-2">
                                    {[
                                        { label: 'Before 6 AM', value: '0-6' },
                                        { label: '6 AM - 12 PM', value: '6-12' },
                                        { label: '12 PM - 6 PM', value: '12-18' },
                                        { label: 'After 6 PM', value: '18-24' }
                                    ].map((block) => (
                                        <label key={block.value} className="flex items-center space-x-2 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={selectedTimeBlocks.includes(block.value)}
                                                onChange={(e) => {
                                                    if (e.target.checked) setSelectedTimeBlocks([...selectedTimeBlocks, block.value]);
                                                    else setSelectedTimeBlocks(selectedTimeBlocks.filter(b => b !== block.value));
                                                }}
                                                className="rounded text-blue-600 focus:ring-blue-500"
                                            />
                                            <span className="text-gray-700 dark:text-gray-300">{block.label}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="font-medium text-gray-900 dark:text-white mb-2">Airlines</h3>
                                <div className="space-y-2">
                                    {Array.from(new Set(flights.map(f => f.airline))).map((airline) => (
                                        <label key={airline} className="flex items-center space-x-2 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={selectedAirlines.includes(airline)}
                                                onChange={(e) => {
                                                    if (e.target.checked) setSelectedAirlines([...selectedAirlines, airline]);
                                                    else setSelectedAirlines(selectedAirlines.filter(a => a !== airline));
                                                }}
                                                className="rounded text-blue-600 focus:ring-blue-500"
                                            />
                                            <span className="text-gray-700 dark:text-gray-300">{airline}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-3">
                        {filteredFlights.length > 0 ? (
                            <div className="space-y-4">
                                <p className="text-gray-600 dark:text-gray-400">
                                    {filteredFlights.length} flights found
                                </p>

                                {filteredFlights.map((flight) => (
                                    <div key={flight.id} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                                        <div className="flex justify-between items-center">
                                            <div className="flex items-center gap-6">
                                                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                                    <Plane className="w-6 h-6 text-blue-600" />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-lg dark:text-white">{flight.airline}</p>
                                                    <p className="text-sm text-gray-500">{flight.flightNumber}</p>
                                                </div>
                                            </div>

                                            <div className="text-center">
                                                <p className="text-2xl font-bold dark:text-white">
                                                    {new Date(flight.departureTime).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                                                </p>
                                                <p className="text-sm text-gray-500">{flight.from}</p>
                                            </div>

                                            <div className="text-center">
                                                <Clock className="w-4 h-4 mx-auto text-gray-400" />
                                                <p className="text-xs text-gray-500">{formatDuration(flight.duration)}</p>
                                                <p className="text-xs text-gray-500">
                                                    {flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop`}
                                                </p>
                                            </div>

                                            <div className="text-center">
                                                <p className="text-2xl font-bold dark:text-white">
                                                    {new Date(flight.arrivalTime).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                                                </p>
                                                <p className="text-sm text-gray-500">{flight.to}</p>
                                            </div>

                                            <div className="text-right">
                                                <p className="text-2xl font-bold text-blue-600">
                                                    ₹{flight.price.toLocaleString('en-IN')}
                                                </p>
                                                <button
                                                    onClick={() => handleSelect(flight)}
                                                    className="mt-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                                                >
                                                    Select
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            !loading && !error && (
                                <div className="text-center py-12 text-gray-500 bg-white dark:bg-gray-800 rounded-lg shadow-md">
                                    <p className="text-lg">No flights match your filters</p>
                                    <button
                                        onClick={() => {
                                            setMaxPrice(50000);
                                            setStops([]);
                                            setSelectedAirlines([]);
                                        }}
                                        className="mt-4 text-blue-600 hover:underline"
                                    >
                                        Clear Filters
                                    </button>
                                </div>
                            )
                        )}
                    </div>
                </div>

                {!loading && flights.length === 0 && !error && (
                    <div className="text-center py-12 text-gray-500">
                        Search for flights to get started
                    </div>
                )}
            </div>
        </div>
    );
}
