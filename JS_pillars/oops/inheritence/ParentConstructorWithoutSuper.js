// When we use function instead of class
function Event(dateOfEvent) {
    this.dateOfEvent = dateOfEvent;
}

Event.prototype.bookEvent = function(eventName) {
    console.log(`Event booked: ${eventName}`);
}

function Movie(dateOfEvent, movieName) {
    Event.call(this, dateOfEvent);
    this.movieName = movieName;
}

const avengers = new Movie("2023-11-01", "Avengers");

console.log(avengers);
// Movie { dateOfEvent: '2023-11-01', movieName: 'Avengers' }