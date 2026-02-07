const API_URL = 'http://localhost:5000';

export async function searchFlights(from: string, to: string, date: string, passengers: number = 1) {
    const response = await fetch(`${API_URL}/api/search`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ source: from, destination: to, date, passengers }),
    });
    return response.json();
}

export async function selectFlight(searchId: string, flightId: string) {
    const response = await fetch(`${API_URL}/api/flight/select`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            searchId,
            flightKey: flightId,
            fareId: 'default'
        }),
    });
    return response.json();
}

export async function createBooking(searchId: string, passenger: {
    name: string;
    email: string;
    phone: string;
    dob: string;
    gender: string;
    passport?: string;
}) {
    const response = await fetch(`${API_URL}/api/booking`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ searchId, passenger }),
    });
    return response.json();
}
