class StringCalculator {
    add(string) {
        if (!string) {
            return 0;
        }

        const numberAsString = string.split(/[,:]/);

        const result = numberAsString.reduce((accumulator, currentString) => {
            const number = parseInt(currentString, 10);
            return accumulator + number;
        }, 0);
        
        
        return result;
    }
}

export default StringCalculator;