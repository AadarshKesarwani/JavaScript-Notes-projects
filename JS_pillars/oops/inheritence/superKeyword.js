class Event{
    constructor(dateOfEvent){
        this.dateOfEvent = dateOfEvent;
    }

    bookEvent(eventName) {
        console.log(`Event booked: ${eventName}`);
    }
}

class Movie extends Event {
    constructor(dateOfEvent, movieName) {
        super(dateOfEvent);
        this.movieName = movieName;
    }

    watchMovie() {
        console.log(`Watching movie: ${this.movieName}`);
    }
}

const avengers = new Movie("2023-11-01", "Avengers");

console.log(avengers);
//Movie { dateOfEvent: '2023-11-01', movieName: 'Avengers' } 