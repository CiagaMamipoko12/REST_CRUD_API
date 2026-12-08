import { Injectable } from '@nestjs/common';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';
import { bookingsData } from './bookings.data.js';

@Injectable()
export class BookingsService {
    create(createBookingDto: CreateBookingDto) {
        const newBooking = {
            id: bookingsData.length + 1,
            ...createBookingDto,
        };

        bookingsData.push(newBooking);
        return newBooking;
    }

    findAll(room?: string, date?: string) {
        let result = [...bookingsData];

        if (room) {
            result = result.filter((booking) => booking.room === room);
        }

        if (date) {
            result = result.filter((booking) => booking.date === date);
        }

        return result;
    }

    findOne(id: number) {
        return bookingsData.find((booking) => booking.id === id);
    }

    update(id: number, updateBookingDto: UpdateBookingDto) {
        const booking = bookingsData.find((item) => item.id === id);

        if (!booking) {
            return null;
        }

        Object.assign(booking, updateBookingDto);
        return booking;
    }

    remove(id: number) {
        const index = bookingsData.findIndex((booking) => booking.id === id);

        if (index === -1) {
            return null;
        }

        return bookingsData.splice(index, 1);
    }

    search(q: string) {
        const keyword = q.toLowerCase();

        return bookingsData.filter((booking) =>
            booking.bookedBy.toLowerCase().includes(keyword),
        );
    }
}