export interface Flight {
    id: string;
    from: string;
    to: string;
    airline: string;
    flightNumber: string;
    departureTime: string;
    arrivalTime: string;
    duration: number;
    stops: number;
    price: number;
    cabinClass: string;
    refundable: boolean;
}

export interface Booking {
    bookingId: string;
    flight: Flight;
    passenger: {
        name: string;
        email: string;
        phone: string;
        dob: string;
        gender: string;
        passport?: string;
    };
    totalPrice: number;
    createdAt: string;
}
