class MovieTicket {
    constructor(movieName, seatNo, price) {
        this.movieName = movieName;
        this.seatNo = seatNo;
        this.price = price;
    }
}

MovieTicket.prototype.printTicket = function () {
    console.log(`Ticket: ${this.movieName} | Seat ${this.seatNo} | $${this.price.toFixed(2)}`);
};

class OnlineTicket extends MovieTicket {
    constructor(movieName, seatNo, price, convenienceFee) {
        super(movieName, seatNo, price);
        this.convenienceFee = convenienceFee;
    }

    getTotalAmount() {
        return this.price + this.convenienceFee;
    }
}

const tickets = [
    new OnlineTicket("The Great Adventure", "A12", 14, 2),
    new OnlineTicket("Ocean Lights", "C08", 12, 1.5)
];

tickets.forEach(ticket => {
    ticket.printTicket();
    console.log(`Total with convenience fee: $${ticket.getTotalAmount().toFixed(2)}`);
});

console.log(
    "Prototype chain works:",
    tickets[0] instanceof OnlineTicket,
    tickets[0] instanceof MovieTicket,
    MovieTicket.prototype.isPrototypeOf(tickets[0])
);
