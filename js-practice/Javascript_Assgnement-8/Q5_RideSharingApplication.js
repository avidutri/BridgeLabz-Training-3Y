class User {
    constructor(name, rating) {
        this.name = name;
        this.rating = rating;
    }
}

class Driver extends User {
    constructor(name, rating, vehicle, licensePlate) {
        super(name, rating);
        this.vehicle = vehicle;
        this.licensePlate = licensePlate;
    }
}

class Trip {
    constructor(fromLocation, toLocation, distance) {
        this.fromLocation = fromLocation;
        this.toLocation = toLocation;
        this.distance = distance;
    }

    calculateFare() {
        if (typeof this.distance !== "number" || !Number.isFinite(this.distance) || this.distance < 0) {
            throw new Error("Trip distance must be a non-negative number.");
        }

        return this.distance * 12;
    }
}

const rider = new User("Asha", 4.8);
const driver = new Driver("Vikram", 4.9, "Blue sedan", "MH-12-AB-1234");
console.log(`Rider: ${rider.name} (${rider.rating} stars)`);
console.log(`Driver: ${driver.name}, ${driver.vehicle} (${driver.licensePlate})`);

[
    new Trip("Station", "Museum", 8),
    new Trip("Station", "Airport", -3),
    new Trip("Station", "Market")
].forEach(trip => {
    try {
        console.log(
            `${trip.fromLocation} to ${trip.toLocation}: $${trip.calculateFare().toFixed(2)}`
        );
    } catch (error) {
        console.error(`Unable to calculate fare: ${error.message}`);
    }
});
