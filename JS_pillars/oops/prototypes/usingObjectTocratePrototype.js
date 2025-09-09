function Events(dateOfEvent){
    this.dateOfEvent = dateOfEvent;
}

Events.prototype.bookEvent = function(eventName) {
    console.log(`Event booked: ${eventName}`);
}

function Movie(movieName){
    this.movieName = movieName;
}

Movie.prototype = Object.create(Events.prototype);

const avengers = new Movie("Avengers");
avengers.bookEvent("Avengers Premiere");

console.log(avengers);
