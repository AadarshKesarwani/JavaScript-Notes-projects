class Events{
    bookEvent(){
        console.log("Event booked successfully!");
    }
}


class Movie extends Events{
    showTime(){
        console.log("Movie show time is 7 PM");
    }
}

class Comedy extends Events{
    showTime(){
        console.log("Comedy show time is 9 PM");
    }
}


console.log(Movie.prototype.__proto__ === Events.prototype); // true
