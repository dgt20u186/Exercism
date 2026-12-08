//
// This is only a SKELETON file for the 'Line Up' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const format = (name, number) => {
    let message;
    if ((number % 10 == 1) && (number % 100 != 11)) {
        message = `${name}, you are the ${number}st customer we serve today. Thank you!`;
    }

    else if ((number % 10 == 2) && (number % 100 != 12)) {
        message = `${name}, you are the ${number}nd customer we serve today. Thank you!`;
    }

    else if ((number % 10 == 3) && (number % 100 != 13)) {
        message = `${name}, you are the ${number}rd customer we serve today. Thank you!`;
    }
    
    else {
        message = `${name}, you are the ${number}th customer we serve today. Thank you!`;
    }

    return message;
};
